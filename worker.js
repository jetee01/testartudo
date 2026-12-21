const RAW_BASE =
  "https://raw.githubusercontent.com/jetee01/testartudo/main/pages";

const ASSET_TYPES = {
  ".js": "application/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".woff": "font/woff",
  ".woff2": "font/woff2",
};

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
    const isNextAsset =
      url.pathname.startsWith("/_next/static/") ||
      url.pathname === "/icon.svg";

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
      } else {
        const extension = url.pathname.match(/\.[a-z0-9]+$/i)?.[0].toLowerCase();
        if (extension && ASSET_TYPES[extension]) {
          headers.set("Content-Type", ASSET_TYPES[extension]);
        }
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
