const LANGUAGE_COOKIE = "kavorix_language";

export async function onRequest(context) {
  const request = context.request;
  const cookieHeader = request.headers.get("Cookie") || "";
  const preference = cookieHeader.match(/(?:^|;\s*)kavorix_language=(sv|en)(?:;|$)/);
  const country = request.cf && request.cf.country;
  const initialLanguage = preference ? preference[1] : (country === "SE" ? "sv" : null);

  let response = await context.next();
  const contentType = response.headers.get("Content-Type") || "";

  if (!contentType.toLowerCase().includes("text/html")) return response;

  response = new HTMLRewriter()
    .on("body", {
      element(element) {
        element.append(
          '<script src="/locale.js" defer></script><script src="/locale-extra.js" defer></script>',
          { html: true }
        );
      }
    })
    .transform(response);

  if (!preference && initialLanguage === "sv") {
    const headers = new Headers(response.headers);
    headers.append("Set-Cookie", LANGUAGE_COOKIE + "=sv; Path=/; Max-Age=31536000; SameSite=Lax; Secure");
    response = new Response(response.body, {
      status: response.status,
      statusText: response.statusText,
      headers
    });
  }

  return response;
}
