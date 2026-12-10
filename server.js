import { join, resolve, extname } from "node:path";

const port = Number(process.env.PORT) || 3000;
const distDir = resolve(import.meta.dir, "dist");
const indexFile = Bun.file(join(distDir, "index.html"));

const mimeTypes = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".mjs": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".ico": "image/x-icon",
  ".woff": "font/woff",
  ".woff2": "font/woff2",
  ".ttf": "font/ttf",
  ".map": "application/json; charset=utf-8"
};

Bun.serve({
  hostname: "0.0.0.0",
  port,
  async fetch(request) {
    const url = new URL(request.url);

    if (url.pathname === "/health") {
      return Response.json({ status: "ok" });
    }

    let pathname;
    try {
      pathname = decodeURIComponent(url.pathname);
    } catch {
      return new Response("Bad Request", { status: 400 });
    }

    const requestedPath = pathname === "/" ? join(distDir, "index.html") : resolve(distDir, "." + pathname);
    if (requestedPath.startsWith(distDir + "/") || requestedPath === distDir) {
      const file = Bun.file(requestedPath);
      if (await file.exists()) {
        return new Response(file, {
          headers: {
            "Content-Type": mimeTypes[extname(requestedPath).toLowerCase()] || "application/octet-stream"
          }
        });
      }
    }

    // React Router: a kliensoldali útvonalakat az index.html kezeli.
    if (!extname(pathname) && await indexFile.exists()) {
      return new Response(indexFile, {
        headers: { "Content-Type": "text/html; charset=utf-8" }
      });
    }

    return new Response("Not Found", { status: 404 });
  }
});

console.log(`Chess frontend listening on port ${port}`);
