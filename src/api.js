/**
 * API client do game-server (Node + socket.io + SQLite).
 * O servidor é a fonte da verdade (Campeões, Itens, PowerUps, Treinos, Progresso);
 * sem servidor, o jogo cai de volta para localStorage (offline-first).
 */
const FALLBACK_SERVER = "http://localhost:3002";
/** Configuração injetada pelo servidor estático (`/runtime-config.js`) ou pelo build. */
const RUNTIME_CONFIG = (() => {
  try { return (typeof window !== "undefined" && window.__KITING_CONFIG__) || {}; }
  catch { return {}; }
})();

function normalizeServerUrl(value) {
  const raw = String(value || "").trim().replace(/\/+$/, "");
  if (!raw) return "";
  try {
    const base = typeof location !== "undefined" ? location.href : undefined;
    return new URL(raw, base).toString().replace(/\/+$/, "");
  } catch {
    return raw;
  }
}

/**
 * URL do game-server. Precedência:
 *   1. override local (`?server=` ou localStorage `kitingVersus-web.server`);
 *   2. `GAME_SERVER_URL` injetada em runtime/build (hospedagem);
 *   3. dedução: localhost/dev usa :3002; em domínio público usa a MESMA
 *      origem (basta apontar /api e /socket.io para o game-server no proxy).
 *
 * Domínios sem porta são suportados: `https://kiting.exemplo.com` funciona
 * tanto no runtime-config quanto no override/localStorage.
 */
function defaultServer() {
  const runtime = normalizeServerUrl(RUNTIME_CONFIG.serverUrl);
  if (runtime) return runtime;
  try {
    const { protocol, hostname, port } = location;
    if (!hostname) return FALLBACK_SERVER;
    if (port === "3002") return location.origin;
    const isPrivate = hostname === "localhost"
      || hostname === "127.0.0.1"
      || hostname === "::1"
      || /^192\.168\./.test(hostname)
      || /^10\./.test(hostname)
      || /^172\.(1[6-9]|2\d|3[01])\./.test(hostname);
    if (isPrivate) return `${protocol}//${hostname}:3002`;
    return location.origin;
  } catch { return FALLBACK_SERVER; }
}
const DEFAULT_SERVER = defaultServer();
const TOKEN_KEY = "kitingVersus-web.token";
const ADMIN_TOKEN_KEY = "kitingVersus-web.admin-token";

export const SERVER_URL = () => {
  try {
    const params = new URLSearchParams(location.search);
    const override = params.get("server") || localStorage.getItem("kitingVersus-web.server");
    return normalizeServerUrl(override) || DEFAULT_SERVER;
  } catch {
    return DEFAULT_SERVER;
  }
};
export function getToken() { try { return localStorage.getItem(TOKEN_KEY); } catch { return null; } }
export function setToken(t) { try { t ? localStorage.setItem(TOKEN_KEY, t) : localStorage.removeItem(TOKEN_KEY); } catch {} }
export function getAdminToken() { try { return sessionStorage.getItem(ADMIN_TOKEN_KEY); } catch { return null; } }
export function setAdminToken(t) { try { t ? sessionStorage.setItem(ADMIN_TOKEN_KEY, t) : sessionStorage.removeItem(ADMIN_TOKEN_KEY); } catch {} }

async function request(path, opts = {}) {
  const headers = { "Content-Type": "application/json", ...(opts.headers || {}) };
  const token = getToken();
  if (token) headers.Authorization = `Bearer ${token}`;
  const res = await fetch(SERVER_URL() + path, { ...opts, headers });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || `HTTP ${res.status}`);
  return data;
}

/** Requisição autenticada como admin do SERVIDOR (token separado do jogador). */
async function adminRequest(path, opts = {}) {
  const headers = { "Content-Type": "application/json", ...(opts.headers || {}) };
  const token = getAdminToken();
  if (token) headers.Authorization = `Bearer ${token}`;
  const res = await fetch(SERVER_URL() + path, { ...opts, headers });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || `HTTP ${res.status}`);
  return data;
}

/**
 * Login de admin validado pelo servidor. Não usa (nem substitui) o token do
 * jogador: a autoridade de admin é do servidor, não do localStorage.
 */
export async function adminLogin(name, password) {
  const res = await fetch(SERVER_URL() + "/api/auth/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name, password }),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || `HTTP ${res.status}`);
  if (!data.user?.is_admin) throw new Error("usuário não é admin do servidor");
  setAdminToken(data.token);
  return data.user;
}
export function adminLogout() { setAdminToken(null); }

/** Persiste config + overrides de tuning no servidor (PUT /api/config, admin-only). */
export async function saveConfig(payload) {
  return adminRequest("/api/config", { method: "PUT", body: JSON.stringify(payload) });
}
export async function available() {
  try { const r = await fetch(SERVER_URL() + "/health"); return r.ok; } catch { return false; }
}
export const api = {
  async login(name, password) {
    const r = await request("/api/auth/login", { method: "POST", body: JSON.stringify({ name, password }) });
    setToken(r.token); return r.user;
  },
  async register(name, password) {
    const r = await request("/api/auth/register", { method: "POST", body: JSON.stringify({ name, password }) });
    setToken(r.token); return r.user;
  },
  async me() { return (await request("/api/auth/me")).user; },
  async logout() { try { await request("/api/auth/logout", { method: "POST", body: "{}" }); } finally { setToken(null); } },
  async champions() { return (await request("/api/champions")).champions; },
  async items() { return (await request("/api/items")).items; },
  async powerups() { return (await request("/api/powerups")).powerups; },
  async trainings() { return (await request("/api/trainings")).trainings; },
  async progress() { return (await request("/api/progress")).progress; },
  async importProgress(progress) {
    return request("/api/progress/import", { method: "POST", body: JSON.stringify({ progress }) });
  },
  async resetProgress() { return request("/api/progress", { method: "DELETE" }); },
  async recordProgress(training_key, level, score, stats) {
    return request("/api/progress", { method: "POST", body: JSON.stringify({ training_key, level, score, stats }) });
  },
  async config() { return (await request("/api/config")).config; },
};
