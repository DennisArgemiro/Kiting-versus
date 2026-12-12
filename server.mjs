/**
 * Zero-dependency static server for the browser trainer.
 *
 * ES modules cannot be loaded from file:// (the browser blocks them for
 * cross-origin reasons), so the trainer is served over http://localhost.
 *
 *   node server.mjs [port]
 *
 * Configuração (`.env` ou variáveis de ambiente):
 *   PORT=5173
 *   GAME_SERVER_URL=https://game.exemplo.com
 */
import { createServer } from "node:http";
import { readFile, stat } from "node:fs/promises";
import { extname, join, normalize, sep } from "node:path";
import { fileURLToPath } from "node:url";
import { dirname } from "node:path";

const ROOT = dirname(fileURLToPath(import.meta.url));

/** Carrega .env sem dependências. Variáveis já definidas no ambiente vencem. */
async function loadDotEnv() {
  try {
    const text = await readFile(join(ROOT, ".env"), "utf8");
    for (const rawLine of text.split(/\r?\n/)) {
      const line = rawLine.trim();
      if (!line || line.startsWith("#")) continue;
      const eq = line.indexOf("=");
      if (eq < 1) continue;
      const key = line.slice(0, eq).trim();
      let value = line.slice(eq + 1).trim();
      if (
        (value.startsWith('"') && value.endsWith('"')) ||
        (value.startsWith("'") && value.endsWith("'"))
      ) {
        value = value.slice(1, -1);
      }
      if (/^[A-Za-z_][A-Za-z0-9_]*$/.test(key) && process.env[key] === undefined) {
        process.env[key] = value;
      }
    }
  } catch {
    /* sem .env: usa apenas o ambiente do processo */
  }
}

await loadDotEnv();

const PORT = Number(process.argv[2] || process.env.PORT || 5173);
const GAME_SERVER_URL = (process.env.GAME_SERVER_URL || process.env.VITE_GAME_SERVER_URL || "").trim();

const TYPES = {
  ".html": "text/html; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".mjs": "application/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".svg": "image/svg+xml",
  ".ico": "image/x-icon",
  ".webmanifest": "application/manifest+json",
};

const server = createServer(async (req, res) => {
  try {
    const url = new URL(req.url, `http://${req.headers.host}`);
    let pathname = decodeURIComponent(url.pathname);
    if (pathname === "/") pathname = "/index.html";

    // Config de runtime: o client lê window.__KITING_CONFIG__.serverUrl.
    if (pathname === "/runtime-config.js") {
      const payload = JSON.stringify({ serverUrl: GAME_SERVER_URL });
      res.writeHead(200, {
        "Content-Type": TYPES[".js"],
        "Cache-Control": "no-store, max-age=0",
      });
      res.end(`window.__KITING_CONFIG__ = Object.freeze(${payload});\n`);
      return;
    }

    const target = normalize(join(ROOT, pathname));
    if (!target.startsWith(ROOT + sep) && target !== ROOT) {
      res.writeHead(403).end("Forbidden");
      return;
    }

    const info = await stat(target).catch(() => null);
    if (!info || !info.isFile()) {
      res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
      res.end("404 — não encontrado");
      return;
    }

    const body = await readFile(target);
    res.writeHead(200, {
      "Content-Type": TYPES[extname(target).toLowerCase()] || "application/octet-stream",
      "Cache-Control": "no-cache",
    });
    res.end(body);
  } catch (err) {
    res.writeHead(500, { "Content-Type": "text/plain; charset=utf-8" });
    res.end(`500 — ${err.message}`);
  }
});

server.listen(PORT, () => {
  console.log(`\n  SkillGap Web rodando em http://localhost:${PORT}\n`);
  console.log(`  Game-server: ${GAME_SERVER_URL || "(automático: localhost:3002 / mesma origem)"}\n`);
  console.log("  Pressione Ctrl+C para encerrar.\n");
});
