// main.ts — entry point for the Lighthouse Keeper point-and-click game.
// Serves the static game/ directory over HTTP (no build step, no network).
// Node 22. Run: npx tsx main.ts  (or: node --experimental-strip-types main.ts)
import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { join, extname } from "node:path";

const PORT = Number(process.env.PORT ?? 8080);
const ROOT = join(import.meta.dirname, "game");
const MIME: Record<string, string> = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".svg": "image/svg+xml",
  ".wav": "audio/wav",
  ".json": "application/json",
};

const server = createServer(async (req, res) => {
  const path = req.url === "/" ? "/index.html" : (req.url ?? "/index.html").split("?")[0];
  try {
    const file = await readFile(join(ROOT, path));
    res.writeHead(200, { "Content-Type": MIME[extname(path)] ?? "application/octet-stream" });
    res.end(file);
  } catch {
    res.writeHead(404, { "Content-Type": "text/plain" });
    res.end("not found");
  }
});

server.listen(PORT, () => {
  console.log(`Lighthouse Keeper game at http://localhost:${PORT}/`);
});
