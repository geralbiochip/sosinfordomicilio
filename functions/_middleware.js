// Cloudflare Pages Functions: acrescenta a protecao de conteudo e o link AnyDesk a todas as paginas HTML.
const HEAD_EXTRA =
  '<link rel="stylesheet" href="/assets/protecao-conteudo.css">' +
  '<script defer src="/assets/protecao-conteudo.js"></script>' +
  '<script defer src="/assets/suporte-remoto.js"></script>';

export async function onRequest(context) {
  const response = await context.next();
  const type = response.headers.get("content-type") || "";
  if (!type.includes("text/html")) return response;

  const path = new URL(context.request.url).pathname;
  if (path.startsWith("/assets/") || /\/google[^/]*\.html$/i.test(path)) return response;

  return new HTMLRewriter()
    .on("head", {
      element(el) {
        el.append(HEAD_EXTRA, { html: true });
      },
    })
    .transform(response);
}
