const RAW_BASE =
  "https://raw.githubusercontent.com/jetee01/testartudo/main/pages";

function textResponse(body, status) {
  return new Response(body, {
    status,
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "X-Content-Type-Options": "nosniff",
    },
  });
}

export default {
  async fetch(request) {
    if (request.method !== "GET" && request.method !== "HEAD") {
      return new Response("Método não permitido", {
        status: 405,
        headers: { Allow: "GET, HEAD" },
      });
    }

    const url = new URL(request.url);
    const isPage = url.pathname === "/" || url.pathname === "/index.html";
    const isNextAsset = url.pathname.startsWith("/_next/static/");

    if (!isPage && !isNextAsset) {
      return textResponse("Não encontrado", 404);
    }

    const sourceUrl = isPage
      ? `${RAW_BASE}/index.html`
      : `${RAW_BASE}${url.pathname}`;

    try {
      const source = await fetch(sourceUrl);
      if (!source.ok) {
        return textResponse(
          isPage
            ? "Não foi possível carregar o index.html exportado do GitHub."
            : "Não foi possível carregar um recurso do site no GitHub.",
          502,
        );
      }

      const headers = new Headers(source.headers);
      headers.set(
        "Cache-Control",
        isPage ? "public, max-age=300" : "public, max-age=86400",
      );
      headers.set("X-Content-Type-Options", "nosniff");

      if (isPage) {
        headers.set("Content-Type", "text/html; charset=utf-8");
      }

      return new Response(request.method === "HEAD" ? null : source.body, {
        status: source.status,
        headers,
      });
    } catch {
      return textResponse(
        isPage ? "Erro ao carregar a página." : "Erro ao carregar um recurso.",
        502,
      );
    }
  },
};
