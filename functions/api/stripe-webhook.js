function json(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" }
  });
}

function safeHexEqual(a, b) {
  if (typeof a !== "string" || typeof b !== "string" || a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}

async function verifyStripeSignature(payload, signatureHeader, secret) {
  if (!signatureHeader || !secret) return false;
  const parts = signatureHeader.split(",").map(part => part.trim().split("="));
  const timestamp = parts.find(part => part[0] === "t")?.[1];
  const signatures = parts.filter(part => part[0] === "v1").map(part => part[1]);
  if (!timestamp || !/^\d+$/.test(timestamp) || !signatures.length) return false;
  if (Math.abs(Math.floor(Date.now() / 1000) - Number(timestamp)) > 300) return false;

  const key = await crypto.subtle.importKey(
    "raw", new TextEncoder().encode(secret), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]
  );
  const signed = new TextEncoder().encode(timestamp + "." + payload);
  const digest = await crypto.subtle.sign("HMAC", key, signed);
  const expected = Array.from(new Uint8Array(digest), byte => byte.toString(16).padStart(2, "0")).join("");
  return signatures.some(signature => safeHexEqual(signature, expected));
}

export async function onRequestPost(context) {
  const { request, env } = context;
  if (!env || env.CF_PAGES_BRANCH !== "preview-products") return new Response("Not found", { status: 404 });
  if (!env.DB || !env.STRIPE_WEBHOOK_SECRET) return new Response("Webhook is not configured", { status: 503 });

  try {
    const schemaReady = await env.DB.prepare(
      "SELECT name FROM sqlite_master WHERE type = 'table' AND name IN ('orders', 'order_items')"
    ).all();
    const readyNames = new Set((schemaReady.results || []).map(row => row.name));
    if (!readyNames.has("orders") || !readyNames.has("order_items")) {
      return new Response("Webhook is not configured", { status: 503 });
    }
  } catch {
    return new Response("Webhook is not configured", { status: 503 });
  }

  const payload = await request.text();
  let valid = false;
  try {
    valid = await verifyStripeSignature(payload, request.headers.get("Stripe-Signature"), env.STRIPE_WEBHOOK_SECRET);
  } catch {}
  if (!valid) return new Response("Invalid Stripe signature", { status: 400 });

  let event;
  try {
    event = JSON.parse(payload);
  } catch {
    return new Response("Invalid event payload", { status: 400 });
  }
  if (event.livemode !== false) return new Response("Live-mode events are not accepted", { status: 400 });

  const supportedEvents = new Set([
    "checkout.session.completed",
    "checkout.session.async_payment_succeeded"
  ]);
  if (!supportedEvents.has(event.type)) return json({ received: true });

  const session = event.data && event.data.object;
  const orderId = session && session.metadata && session.metadata.order_id;
  if (!session || typeof session.id !== "string" || !session.id ||
      typeof orderId !== "string" || !orderId ||
      !Number.isSafeInteger(session.amount_total) ||
      typeof session.currency !== "string" || !/^[a-z]{3}$/.test(session.currency)) {
    console.error("[stripe-webhook] rejected event:", event.type, "invalid_session");
    return json({ error: "Invalid checkout session" }, 400);
  }

  try {
    const existingOrder = await env.DB.prepare(
      "SELECT total_minor, currency, stripe_session_id, payment_status FROM orders WHERE id = ?"
    ).bind(orderId).first();

    if (!existingOrder) {
      console.error("[stripe-webhook] rejected event:", event.type, "order_not_found");
      return json({ error: "Order not found" }, 404);
    }

    const matchesOrder =
      existingOrder.stripe_session_id === session.id &&
      existingOrder.currency === session.currency &&
      Number(existingOrder.total_minor) === session.amount_total;

    if (!matchesOrder) {
      console.error("[stripe-webhook] rejected event:", event.type, "order_session_amount_currency_mismatch");
      return json({ error: "Checkout session does not match order" }, 409);
    }

    if (existingOrder.payment_status === "paid") return json({ received: true });

    if (session.payment_status !== "paid") return json({ received: true });

    const shipping = session.shipping_details ||
      (session.collected_information && session.collected_information.shipping_details) || {};
    const customer = session.customer_details || {};
    const address = shipping.address || customer.address || null;
    const customerName = shipping.name || customer.name || null;
    const customerEmail = customer.email || session.customer_email || null;
    const paidAt = new Date().toISOString();

    await env.DB.prepare(
      "UPDATE orders SET stripe_payment_intent_id = ?, customer_email = ?, customer_name = ?, shipping_address_json = ?, payment_status = 'paid', order_status = 'paid', paid_at = COALESCE(paid_at, ?) WHERE id = ? AND payment_status != 'paid'"
    ).bind(
      typeof session.payment_intent === "string" ? session.payment_intent : null,
      customerEmail,
      customerName,
      address ? JSON.stringify(address) : null,
      paidAt,
      orderId
    ).run();
  } catch {
    console.error("[stripe-webhook] processing failed:", event.type, "database_or_update_error");
    return json({ error: "Webhook processing failed" }, 500);
  }

  return json({ received: true });
}
