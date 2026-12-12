/**
 * Gera runtime-config.js para hospedagens estáticas (Vercel, Netlify, etc.).
 *
 *   GAME_SERVER_URL=https://game.exemplo.com npm run build
 *
 * O servidor local (`node server.mjs`) não usa este arquivo: ele responde
 * /runtime-config.js dinamicamente com a mesma variável.
 */
import { writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const ROOT = dirname(dirname(fileURLToPath(import.meta.url)));
const serverUrl = (process.env.GAME_SERVER_URL || process.env.VITE_GAME_SERVER_URL || "").trim();
const content = `window.__KITING_CONFIG__ = Object.freeze(${JSON.stringify({ serverUrl })});\n`;

await writeFile(join(ROOT, "runtime-config.js"), content, "utf8");
console.log(`runtime-config.js gerado (serverUrl: ${serverUrl || "automático"})`);
