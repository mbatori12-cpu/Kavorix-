const TEST_PRODUCT = {
  id: "kavorix-test-product",
  name: "Kavorix Test Product",
  unitAmount: 100,
  currency: "eur"
};

function json(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" }
  });
}

function notConfigured() {
  return json({ error: "Checkout is not configured" }, 503);
}

export async function onRequestPost(context) {
  const { request, env } = context;
  if (!env || env.CF_PAGES_BRANCH !== "preview-products") {
    return json({ error: "Not found" }, 404);
  }

  if (!env.DB || !env.STRIPE_SECRET_KEY || !env.STRIPE_WEBHOOK_SECRET ||
      !String(env.STRIPE_SECRET_KEY).startsWith("sk_test_")) {
    return notConfigured();
  }

  const origin = request.headers.get("Origin");
  if (origin) {
    try {
      if (new URL(origin).host !== new URL(request.url).host) return json({ error: "Invalid request origin" }, 403);
    } catch {
      return json({ error: "Invalid request origin" }, 403);
    }
  }

  let body;
  try {
    body = await request.json();
  } catch {
    return json({ error: "Invalid checkout request" }, 400);
  }

  if (!body || !Array.isArray(body.items) || body.items.length !== 1) {
    return json({ error: "Only the preview Test product is available for checkout." }, 400);
  }
  const item = body.items[0];
  const quantity = Number(item && item.quantity);
  if (!item || item.id !== TEST_PRODUCT.id || !Number.isInteger(quantity) || quantity < 1 || quantity > 10) {
    return json({ error: "The Test product or quantity is invalid." }, 400);
  }

  const orderId = crypto.randomUUID();
  const randomBytes = crypto.getRandomValues(new Uint8Array(6));
  const orderNumber = "KVX-" + Array.from(randomBytes, byte => byte.toString(16).padStart(2, "0")).join("").toUpperCase();
  const subtotal = TEST_PRODUCT.unitAmount * quantity;
  const now = new Date().toISOString();
  const site = new URL(request.url).origin;

  try {
    const schemaReady = await env.DB.prepare(
      "SELECT name FROM sqlite_master WHERE type = 'table' AND name IN ('orders', 'order_items')"
    ).all();
    const readyNames = new Set((schemaReady.results || []).map(row => row.name));
    if (!readyNames.has("orders") || !readyNames.has("order_items")) return notConfigured();

    await env.DB.prepare(
      "INSERT INTO orders (id, order_number, currency, subtotal_minor, shipping_minor, total_minor, payment_status, order_status, created_at) VALUES (?, ?, 'eur', ?, 0, ?, 'pending', 'pending', ?)"
    ).bind(orderId, orderNumber, subtotal, subtotal, now).run();

    await env.DB.prepare(
      "INSERT INTO order_items (order_id, product_id, product_name, unit_amount_minor, quantity, line_total_minor) VALUES (?, ?, ?, ?, ?, ?)"
    ).bind(orderId, TEST_PRODUCT.id, TEST_PRODUCT.name, TEST_PRODUCT.unitAmount, quantity, subtotal).run();

    const form = new URLSearchParams();
    form.set("mode", "payment");
    form.set("payment_method_types[0]", "card");
    form.set("customer_creation", "always");
    form.set("shipping_address_collection[allowed_countries][0]", "SE");
    form.set("shipping_options[0][shipping_rate_data][type]", "fixed_amount");
    form.set("shipping_options[0][shipping_rate_data][display_name]", "Free test shipping");
    form.set("shipping_options[0][shipping_rate_data][fixed_amount][amount]", "0");
    form.set("shipping_options[0][shipping_rate_data][fixed_amount][currency]", "eur");
    form.set("line_items[0][quantity]", String(quantity));
    form.set("line_items[0][price_data][currency]", TEST_PRODUCT.currency);
    form.set("line_items[0][price_data][unit_amount]", String(TEST_PRODUCT.unitAmount));
    form.set("line_items[0][price_data][product_data][name]", TEST_PRODUCT.name);
    form.set("client_reference_id", orderId);
    form.set("metadata[order_id]", orderId);
    form.set("metadata[order_number]", orderNumber);
    form.set("metadata[environment]", "preview");
    form.set("success_url", site + "/?checkout=processing&session_id={CHECKOUT_SESSION_ID}");
    form.set("cancel_url", site + "/?checkout=cancelled");

    const stripeResponse = await fetch("https://api.stripe.com/v1/checkout/sessions", {
      method: "POST",
      headers: {
        "Authorization": "Bearer " + env.STRIPE_SECRET_KEY,
        "Content-Type": "application/x-www-form-urlencoded"
      },
      body: form
    });
    const session = await stripeResponse.json();
    if (!stripeResponse.ok || !session.url || !session.id) {
      await env.DB.prepare("UPDATE orders SET payment_status = 'checkout_error', order_status = 'checkout_error' WHERE id = ?")
        .bind(orderId).run();
      return json({ error: "Unable to start checkout. Please try again." }, 502);
    }

    await env.DB.prepare("UPDATE orders SET stripe_session_id = ? WHERE id = ?")
      .bind(session.id, orderId).run();

    return json({ url: session.url });
  } catch (error) {
    try {
      await env.DB.prepare("UPDATE orders SET payment_status = 'checkout_error', order_status = 'checkout_error' WHERE id = ?")
        .bind(orderId).run();
    } catch {}
    return json({ error: "Checkout is temporarily unavailable." }, 503);
  }
}
