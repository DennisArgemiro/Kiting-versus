import { Loop } from "./core/loop.js";
import { Input } from "./core/input.js";
import { Scene3D } from "./engine/scene3d.js";
import { buildDrills, CATEGORY_LABEL } from "./drills/index.js";
import { loadOverrides, importOverrides } from "./drills/tuning.js";
import { store } from "./store.js";
import { orderLabel } from "./engine/orders.js";
import { formatTime, makeRng } from "./core/math.js";
import { config, applyChampionOverrides, applyDrillOverrides } from "./config.js";
import { syncArena, ARENA } from "./engine/battlefield.js";
import { buildVersusDrill } from "./drills/versus.js";
import { OnlineVersusDrill } from "./drills/versus-online.js";
import { createAdmin } from "./admin.js";
import { gameState } from "./core/GameState.js";
import { championRegistry, preloadChampions } from "./champions/index.js";
import { updateHud, updateCameraMode, banner } from "./ui/hud.js";
import { getToken, SERVER_URL } from "./api.js";

const $ = (sel) => document.querySelector(sel);

let lastFrame = performance.now();
let lastDelta = 0.016;
let configSyncTimer = 0;

const app = {
  champions: [],
  rawChampions: [],
  kitingVersus: null,
  drills: [],
  byId: new Map(),
  filter: "all",
  session: null,
  loop: null,
  admin: null,
  config,
  socket: null,
  onlineRoom: null,
  onlineOpponent: null,
  onlineConnected: false,
  online: null, // estado do fluxo online (fila/confirmação/partida)
  onlineCountdownInterval: null,
  onlineQueueTicker: null,
  adminAuthenticated: false,
};

// Socket e REST usam a MESMA fonte de URL (api.js → SERVER_URL()).
// Objeto app no scope do módulo; sem window.app global.

const ADMIN_AUTH_KEY = 'kitingVersus-web.admin-auth';
const ADMIN_SESSION_KEY = 'kitingVersus-web.admin-session';
const DEFAULT_ADMIN_PASSWORD_HASH = '240be518fabd2724ddb6f04eeb1da5967448d7e831c08c8fa822809f74c720a9';
const ADMIN_PASSWORD_HASH_ENV = (typeof ADMIN_PASSWORD_HASH !== 'undefined') ? ADMIN_PASSWORD_HASH : null;

async function hashPassword(password) {
  const encoder = new TextEncoder();
  const data = encoder.encode(password);
  const hashBuffer = await crypto.subtle.digest('SHA-256', data);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  return hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
}

function getStoredPasswordHash() {
  try {
    const stored = localStorage.getItem('kitingVersus-web.admin-password');
    return stored || ADMIN_PASSWORD_HASH_ENV || DEFAULT_ADMIN_PASSWORD_HASH;
  } catch {
    return ADMIN_PASSWORD_HASH_ENV || DEFAULT_ADMIN_PASSWORD_HASH;
  }
}

function setStoredPasswordHash(hash) {
  try {
    localStorage.setItem('kitingVersus-web.admin-password', hash);
  } catch {}
}

function isAdminAuthenticated() {
  try {
    const session = sessionStorage.getItem(ADMIN_SESSION_KEY);
    if (session === 'authenticated') return true;
    const persistent = localStorage.getItem(ADMIN_AUTH_KEY);
    return persistent === 'true';
  } catch {
    return false;
  }
}

function setAdminAuthenticated(remember = false) {
  try {
    sessionStorage.setItem(ADMIN_SESSION_KEY, 'authenticated');
    if (remember) {
      localStorage.setItem(ADMIN_AUTH_KEY, 'true');
    }
    app.adminAuthenticated = true;
  } catch {
    app.adminAuthenticated = true;
  }
}

function clearAdminAuth() {
  try {
    sessionStorage.removeItem(ADMIN_SESSION_KEY);
    localStorage.removeItem(ADMIN_AUTH_KEY);
  } catch {}
  app.adminAuthenticated = false;
  import("./api.js").then(({ adminLogout }) => adminLogout()).catch(() => {});
}

async function verifyAdminPassword(password) {
  // Autoridade de admin = servidor. O hash local é só fallback de dev offline.
  let online = false;
  try {
    const { available, adminLogin } = await import("./api.js");
    online = await available();
    if (online) {
      await adminLogin("admin", password);
      return true;
    }
  } catch (err) {
    if (online) return false; // servidor respondeu: senha/usuário inválido
  }
  const hash = await hashPassword(password);
  const storedHash = getStoredPasswordHash();
  return hash === storedHash;
}

async function changeAdminPassword(currentPassword, newPassword) {
  const verified = await verifyAdminPassword(currentPassword);
  if (!verified) return { success: false, error: 'Senha atual incorreta' };
  const newHash = await hashPassword(newPassword);
  setStoredPasswordHash(newHash);
  return { success: true };
}

function showAdminLogin(error = '') {
  showScreen('admin-login');
  const errorEl = $('#login-error');
  const passwordInput = $('#admin-password');
  if (error) {
    errorEl.textContent = error;
    errorEl.classList.add('visible');
  } else {
    errorEl.textContent = '';
    errorEl.classList.remove('visible');
  }
  passwordInput.value = '';
  passwordInput.focus();
}

function bindAdminLoginEvents() {
  const form = $('#admin-login-form');
  const backBtn = $('#login-back');
  const passwordInput = $('#admin-password');
  const errorEl = $('#login-error');

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const password = passwordInput.value;
    if (!password) return;

    const submitBtn = form.querySelector('button[type="submit"]');
    submitBtn.disabled = true;
    submitBtn.textContent = 'Verificando...';
    errorEl.classList.remove('visible');

    try {
      const valid = await verifyAdminPassword(password);
      if (valid) {
        setAdminAuthenticated(true);
        errorEl.classList.remove('visible');
        app.admin?.render();
        showScreen('admin');
      } else {
        errorEl.textContent = 'Senha incorreta. Tente novamente.';
        errorEl.classList.add('visible');
        passwordInput.value = '';
        passwordInput.focus();
      }
    } catch (err) {
      errorEl.textContent = 'Erro ao verificar senha.';
      errorEl.classList.add('visible');
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = 'Entrar';
    }
  });

  backBtn.addEventListener('click', () => {
    showScreen('menu');
  });

  passwordInput.addEventListener('input', () => {
    errorEl.classList.remove('visible');
  });
}

function requireAdminAuth() {
  if (!isAdminAuthenticated()) {
    showAdminLogin();
    return false;
  }
  return true;
}

function logoutAdmin() {
  clearAdminAuth();
  showScreen('menu');
}

/* ───────────────────────── online: UI helpers ───────────────────────── */

function hideOnlineModals() {
  ['#online-queue-modal', '#online-match-modal'].forEach((sel) => {
    document.querySelector(sel)?.classList.remove('visible');
  });
  if (app.onlineCountdownInterval) {
    clearInterval(app.onlineCountdownInterval);
    app.onlineCountdownInterval = null;
  }
  if (app.onlineQueueTicker) {
    clearInterval(app.onlineQueueTicker);
    app.onlineQueueTicker = null;
  }
}

function resetOnlineFlow() {
  hideOnlineModals();
  app.online = null;
}

function setQueueStatus(text) {
  const el = document.querySelector('#online-queue-status');
  if (el) el.textContent = text;
}

function showQueueModal() {
  hideOnlineModals();
  setQueueStatus('Procurando outros jogadores...');
  document.querySelector('#online-queue-modal')?.classList.add('visible');
  const startedAt = Date.now();
  app.onlineQueueTicker = setInterval(() => {
    if (app.online?.state !== 'queued') return;
    const secs = Math.max(0, Math.floor((Date.now() - startedAt) / 1000));
    setQueueStatus(`Procurando outros jogadores... ${secs}s`);
  }, 1000);
}

function championName(alias) {
  const champ = app.champions.find((c) => c.alias === alias);
  return champ?.name || alias || '—';
}

function updateMatchModal() {
  const online = app.online;
  if (!online || online.state !== 'found') return;
  const self = document.querySelector('#online-player-self');
  const opp = document.querySelector('#online-player-opponent');
  const role = online.role;
  const other = role === 'p1' ? 'p2' : 'p1';
  const selfReady = !!online.ready?.[role];
  const oppReady = !!online.ready?.[other];

  if (self) {
    self.querySelector('.online-player-name').textContent = 'Você';
    self.querySelector('.online-player-champ').textContent = championName(online.champion);
    const r = self.querySelector('.online-player-ready');
    r.textContent = selfReady ? '✓ Confirmado' : 'Aguardando';
    r.classList.toggle('is-ready', selfReady);
  }
  if (opp) {
    opp.querySelector('.online-player-name').textContent = online.opponentName || 'Oponente';
    opp.querySelector('.online-player-champ').textContent = championName(online.opponentChampion);
    const r = opp.querySelector('.online-player-ready');
    r.textContent = oppReady ? '✓ Confirmado' : 'Aguardando';
    r.classList.toggle('is-ready', oppReady);
  }

  const status = document.querySelector('#online-match-status');
  if (status) {
    if (selfReady && oppReady) status.textContent = 'Os dois confirmaram — iniciando partida...';
    else if (selfReady) status.textContent = 'Você confirmou. Aguardando o oponente...';
    else if (oppReady) status.textContent = 'O oponente já confirmou. Confirme para começar!';
    else status.textContent = 'Os dois jogadores precisam confirmar.';
  }

  const confirm = document.querySelector('#online-match-confirm');
  if (confirm) {
    confirm.disabled = selfReady;
    confirm.textContent = selfReady ? 'Confirmado' : 'Confirmar';
  }
}

function startConfirmCountdown(ms) {
  const total = Math.max(1, Math.round((Number(ms) || 15000) / 1000));
  let left = total;
  const el = document.querySelector('#online-match-countdown');
  if (el) el.textContent = String(left);
  if (app.onlineCountdownInterval) clearInterval(app.onlineCountdownInterval);
  app.onlineCountdownInterval = setInterval(() => {
    left -= 1;
    if (el) el.textContent = String(Math.max(0, left));
    if (left <= 0) {
      clearInterval(app.onlineCountdownInterval);
      app.onlineCountdownInterval = null;
      const status = document.querySelector('#online-match-status');
      if (status) status.textContent = 'Tempo para confirmar esgotado.';
    }
  }, 1000);
}

function openMatchFound(payload) {
  if (!app.online) app.online = {};
  Object.assign(app.online, {
    state: 'found',
    matchId: payload.matchId,
    roomCode: payload.roomCode,
    role: payload.role,
    champion: payload.champion,
    opponentChampion: payload.opponentChampion,
    opponentName: payload.opponentName,
    settings: payload.settings,
    serverAuthoritative: payload.serverAuthoritative === true,
    ready: { p1: false, p2: false },
  });
  document.querySelector('#online-queue-modal')?.classList.remove('visible');
  updateMatchModal();
  document.querySelector('#online-match-modal')?.classList.add('visible');
  startConfirmCountdown(payload.confirmTimeoutMs);
}

/* ───────────────────────── online: matchmaking ───────────────────────── */

async function startOnlineQueue() {
  if (app.online?.state === 'queued' || app.online?.state === 'found') return;

  let mod;
  try { mod = await import('./api.js'); }
  catch { banner('Servidor online indisponível.', 'bad'); return; }
  const { api, available, getToken } = mod;

  if (!(await available())) {
    banner('Servidor online indisponível. Verifique a configuração do game-server.', 'bad');
    return;
  }

  // Gate de conta: sem token → modal para entrar/criar conta.
  if (!getToken()) {
    openPlayerAuth({
      message: 'Para entrar na fila online você precisa de uma conta no servidor. Entre ou crie uma agora.',
      onSuccess: startOnlineQueue,
    });
    return;
  }
  try {
    await api.me();
  } catch {
    try { mod.setToken?.(null); } catch {}
    openPlayerAuth({
      message: 'Sua sessão expirou. Entre novamente (ou crie uma conta) para jogar online.',
      onSuccess: startOnlineQueue,
    });
    return;
  }

  // O socket é criado no boot quando o servidor já está online; se ele subiu
  // depois (ou o client abriu offline), tenta conectar sob demanda.
  if (!app.socket) {
    try { await initSocket(); } catch {}
  }
  if (!app.socket) { banner('Conexão em tempo real indisponível.', 'bad'); return; }

  const champion = document.querySelector('#arena-p1-champion')?.value;
  if (!champion) { banner('Escolha um campeão antes de entrar na fila.', 'bad'); return; }

  const settings = {
    powerups: !!document.querySelector('#arena-powerups-enabled')?.checked,
    abilities: document.querySelector('#arena-abilities-enabled')
      ? !!document.querySelector('#arena-abilities-enabled').checked
      : true,
  };

  app.online = { state: 'queued', champion, settings, ready: { p1: false, p2: false } };
  showQueueModal();

  const token = getToken();
  const emitFind = () => {
    if (!app.online || app.online.state !== 'queued') return;
    app.socket.emit('find-match', { champion, token, settings });
  };
  if (app.socket.connected) emitFind();
  else {
    setQueueStatus('Conectando ao servidor...');
    app.socket.once('connect', emitFind);
  }
}

function cancelOnlineQueue() {
  try { app.socket?.emit('cancel-match'); } catch {}
  resetOnlineFlow();
  renderArenaSetup();
  showScreen('arena-setup');
}

function confirmOnlineMatch() {
  if (!app.online || app.online.state !== 'found') return;
  app.online.state = 'confirming';
  const btn = document.querySelector('#online-match-confirm');
  if (btn) { btn.disabled = true; btn.textContent = 'Confirmando...'; }
  try { app.socket?.emit('player-ready'); } catch {}
}

function startOnlineMatch(payload) {
  hideOnlineModals();
  if (!app.online) app.online = {};
  Object.assign(app.online, payload, { state: 'playing' });

  const localChampion = app.champions.find((c) => c.alias === payload.champion) || app.champions[0];
  const opponentChampion = app.champions.find((c) => c.alias === payload.opponentChampion) || app.champions[1] || app.champions[0];
  startVersus({
    mode: 'online',
    isBot: false,
    online: payload,
    champion: localChampion,
    champion2: opponentChampion,
  });
}

async function initSocket() {
  if (app.socket) return app.socket;
  if (!window.io) {
    console.warn('Socket.io client not loaded');
    return null;
  }
  let serverUrl;
  try { ({ SERVER_URL: serverUrl } = await import("./api.js")); } catch { return null; }
  app.socket = io(serverUrl(), { transports: ['websocket', 'polling'] });

  app.socket.on('connect', () => {
    app.onlineConnected = true;
    console.log('Connected to online server:', app.socket.id);
  });

  app.socket.on('connect_error', (err) => {
    console.warn('Online socket connection error:', err?.message || err);
    if (app.online?.state === 'queued') {
      setQueueStatus('Reconectando ao servidor...');
    }
  });

  app.socket.on('disconnect', () => {
    app.onlineConnected = false;
    if (app.online?.state === 'playing') {
      banner('Conexão com o servidor perdida.', 'bad');
      finishOnlineByDisconnect();
    } else if (app.online?.state === 'queued' || app.online?.state === 'found' || app.online?.state === 'confirming') {
      resetOnlineFlow();
      banner('Conexão com o servidor perdida.', 'bad');
    }
  });

  app.socket.on('auth-required', () => {
    resetOnlineFlow();
    openPlayerAuth({
      message: 'Sua conta não foi reconhecida pelo servidor. Entre novamente ou crie uma conta.',
      onSuccess: startOnlineQueue,
    });
  });

  app.socket.on('queue-joined', () => {
    if (app.online?.state === 'queued') setQueueStatus('Procurando outros jogadores...');
  });

  app.socket.on('match-found', (payload) => openMatchFound(payload));

  app.socket.on('ready-state', ({ ready } = {}) => {
    if (!app.online || (app.online.state !== 'found' && app.online.state !== 'confirming')) return;
    app.online.ready = { p1: !!ready?.p1, p2: !!ready?.p2 };
    if (app.online.state === 'confirming' && app.online.ready[app.online.role]) {
      app.online.state = 'found';
    }
    updateMatchModal();
  });

  app.socket.on('match-start', (payload) => startOnlineMatch(payload));

  app.socket.on('match-cancelled', ({ reason } = {}) => {
    const messages = {
      'confirm-timeout': 'Tempo para confirmar esgotado. Ninguém confirmou a partida.',
      'player-cancelled': 'A partida foi cancelada por um dos jogadores.',
      'opponent-left': 'O oponente saiu antes da partida começar.',
      'match-timeout': 'A partida expirou.',
    };
    if (app.session?.online) {
      if (reason === 'match-timeout') {
        const run = app.session.run;
        if (run && !run.finished) {
          run.finished = true;
          run.outcome = run.playerKills > run.botKills ? 'victory' : 'defeat';
        }
        banner(messages[reason] || 'Partida encerrada.', run?.outcome === 'victory' ? 'good' : 'bad');
        maybeFinishSession();
        return;
      }
      finishOnlineByDisconnect({ message: messages[reason] || 'Partida encerrada.' });
      return;
    }
    resetOnlineFlow();
    renderArenaSetup();
    showScreen('arena-setup');
    banner(messages[reason] || 'Partida cancelada.', 'bad');
  });

  // Estado autoritativo vindo do servidor central (modo server-authoritative).
  // Ambos os clientes recebem o mesmo estado e renderizam.
  app.socket.on('game-state', (state) => {
    try {
      if (app.session?.run?.applyServerState) {
        app.session.run.applyServerState(state);
        maybeFinishSession();
      } else {
        console.log('[CLIENT] game-state recebido mas run não tem applyServerState', state?.roomCode);
      }
    } catch (e) {
      console.error('applyServerState error', e);
    }
  });

  // Relay da partida (modelo legado host-authoritativo, mantido para retrocompat).
  app.socket.on('opponent-input', ({ input } = {}) => {
    try { app.session?.run?.applyRemoteNet?.(input); } catch {}
  });
  app.socket.on('opponent-state', ({ state } = {}) => {
    try { app.session?.run?.applySnapshot?.(state); } catch {}
  });

  app.socket.on('opponent-disconnected', () => {
    if (app.session?.online) {
      finishOnlineByDisconnect({ message: 'O oponente desconectou. Vitória por W.O.' });
    } else {
      resetOnlineFlow();
      banner('O oponente desconectou.', 'bad');
    }
  });

  app.socket.on('match-ended', ({ winnerRole } = {}) => {
    if (app.session?.online && app.session.run && !app.session.run.finished) {
      const run = app.session.run;
      run.finished = true;
      run.outcome = winnerRole ? (winnerRole === run.localRole ? 'victory' : 'defeat') : 'defeat';
    }
    if (app.online) app.online.ended = true;
    maybeFinishSession();
  });

  app.socket.on('queue-left', () => {});

  app.socket.on('room-error', ({ message } = {}) => {
    resetOnlineFlow();
    banner(message || 'Não foi possível entrar na partida.', 'bad');
  });

  return app.socket;
}

/** Encerra a sessão online (W.O./queda) mantendo o resultado visível. */
function finishOnlineByDisconnect({ message = 'O oponente saiu da partida.' } = {}) {
  if (!app.session?.online) {
    resetOnlineFlow();
    banner(message, 'bad');
    return;
  }
  const run = app.session.run;
  if (!run.finished) {
    run.finished = true;
    run.outcome = 'victory';
  }
  banner(message, 'bad');
  maybeFinishSession();
}

/**
 * Fecha a sessão assim que a run termina — inclusive quando o loop local está
 * pausado ou a aba está em segundo plano (no online o servidor continua
 * simulando; a tela de resultado não pode depender do próximo rAF).
 */
function maybeFinishSession() {
  if (!app.session || app.session.ending) return false;
  if (!app.session.run?.finished) return false;
  app.session.ending = true;
  finishVersus(app.session.run);
  return true;
}

/* ───────────────────────── online: conta do jogador ───────────────────────── */

let pendingAuthAction = null;
let playerAuthMode = "login";
let playerAuthMessageOverride = "";

function setPlayerAuthMode(mode) {
  playerAuthMode = mode === "register" ? "register" : "login";
  const isRegister = playerAuthMode === "register";
  const title = document.querySelector('#player-auth-title');
  const submit = document.querySelector('#player-auth-login');
  const switchBtn = document.querySelector('#player-auth-register');
  const pass = document.querySelector('#player-auth-password');
  const msg = document.querySelector('#player-auth-message');
  if (title) title.textContent = isRegister ? 'Criar conta' : 'Entrar';
  if (submit) submit.textContent = isRegister ? 'Criar conta' : 'Entrar';
  if (switchBtn) {
    switchBtn.textContent = isRegister
      ? 'Já tenho conta? Entrar'
      : 'Ainda não tem conta? Criar conta';
  }
  if (pass) pass.autocomplete = isRegister ? 'new-password' : 'current-password';
  if (msg && !playerAuthMessageOverride) {
    msg.textContent = isRegister
      ? 'Crie sua conta para salvar o progresso e jogar online.'
      : 'Entre com sua conta do servidor para jogar online.';
  }
}

async function openPlayerAuth({ message = '', onSuccess = null } = {}) {
  pendingAuthAction = onSuccess;
  playerAuthMessageOverride = message || "";
  const modal = document.querySelector('#player-auth-modal');
  if (!modal) { banner('Login online indisponível.', 'bad'); return; }
  setPlayerAuthMode("login");
  const msg = document.querySelector('#player-auth-message');
  if (msg) msg.textContent = message || 'Entre com sua conta do servidor para jogar online.';
  const err = document.querySelector('#player-auth-error');
  if (err) { err.textContent = ''; err.classList.remove('visible'); }
  const nameInput = document.querySelector('#player-auth-name');
  const passInput = document.querySelector('#player-auth-password');
  if (passInput) passInput.value = '';
  const art = document.querySelector('#player-auth-art');
  const champ = championByAlias(store.champion());
  if (art && champ) art.src = championImageSrc(champ.alias);
  modal.classList.add('visible');
  nameInput?.focus();

  try {
    const { available } = await import('./api.js');
    if (!(await available())) showAuthError('Servidor online indisponível. Verifique a configuração do game-server.');
  } catch {}
}

function closePlayerAuth() {
  document.querySelector('#player-auth-modal')?.classList.remove('visible');
  pendingAuthAction = null;
}

function showAuthError(text) {
  const el = document.querySelector('#player-auth-error');
  if (!el) return;
  el.textContent = text;
  el.classList.add('visible');
}

async function submitPlayerAuth(create = false) {
  const nameInput = document.querySelector('#player-auth-name');
  const passInput = document.querySelector('#player-auth-password');
  const name = nameInput?.value?.trim() || '';
  const password = passInput?.value || '';
  if (!name) { showAuthError('Informe um nome de usuário.'); nameInput?.focus(); return; }
  if (password.length < 4) { showAuthError('A senha precisa ter pelo menos 4 caracteres.'); passInput?.focus(); return; }

  const loginBtn = document.querySelector('#player-auth-login');
  const registerBtn = document.querySelector('#player-auth-register');
  if (loginBtn) loginBtn.disabled = true;
  if (registerBtn) registerBtn.disabled = true;
  try {
    const { api } = await import('./api.js');
    if (create) await api.register(name, password);
    else await api.login(name, password);
    const openLogin = document.querySelector('#open-login');
    if (openLogin) openLogin.textContent = `Sair (${name})`;
    const mobileOpenLogin = document.querySelector('#mobile-open-login');
    if (mobileOpenLogin) mobileOpenLogin.textContent = `Sair (${name})`;
    const cb = pendingAuthAction;
    pendingAuthAction = null;
    document.querySelector('#player-auth-modal')?.classList.remove('visible');

    // Vincular progresso local à conta (primeiro login importa recordes anônimos).
    try {
      const link = await store.linkAccount(name);
      if (link.imported) {
        banner(`${link.imported} recorde(s) importado(s) para a conta ${name}.`, 'ok');
      }
    } catch (e) {
      console.warn('linkAccount falhou:', e);
    }

    banner(create ? `Conta criada — logado como ${name}` : `Logado como ${name}`, 'ok');
    cb?.();
  } catch (err) {
    const msg = err?.message || 'falha de autenticação';
    showAuthError(create
      ? `Não foi possível criar a conta: ${msg}`
      : `Não foi possível entrar: ${msg}. Se ainda não tem conta, use "Criar conta".`);
    // Mesmo em erro, remover modal para não bloquear a UI
    document.querySelector('#player-auth-modal')?.classList.remove('visible');
  } finally {
    if (loginBtn) loginBtn.disabled = false;
    if (registerBtn) registerBtn.disabled = false;
  }
}

function startVersus(opts) {
  const mode = opts.mode || (opts.isBot === false ? 'online' : 'bot');
  const isBot = mode !== 'online';
  const onlineInfo = opts.online || null;
  app.lastVersusSettings = opts;

  let champion1;
  let champion2;
  if (mode === 'online') {
    champion1 = opts.champion
      || app.champions.find(c => c.alias === $("#arena-p1-champion")?.value)
      || app.champions[0];
    champion2 = opts.champion2
      || app.champions.find(c => c.alias === onlineInfo?.opponentChampion)
      || app.champions[1]
      || app.champions[0];
  } else {
    champion1 = app.champions.find(c => c.alias === $("#arena-p1-champion").value) || app.champions[0];
    champion2 = app.champions.find(c => c.alias === $("#arena-bot-champion").value) || app.champions[1];
  }

  const botDifficulty = $("#arena-bot-difficulty")?.value || 'normal';
  const powerupsEnabled = !!$("#arena-powerups-enabled")?.checked;
  const abilitiesEnabled = mode === 'online'
    ? onlineInfo?.settings?.abilities !== false
    : ($("#arena-abilities-enabled") ? $("#arena-abilities-enabled").checked : true);
  const rng = makeRng((Date.now() ^ (Math.random() * 0xffffffff)) >>> 0);

  // DESTROY old scene/input if they exist (cleanup from previous mode)
  // Remove old canvas/WebGL context para evitar acumulação de contexts (Chrome ~16 limit)
  const container = $("#arena-game-stage");
  const oldCanvas = container.querySelector("canvas");
  if (oldCanvas) {
    container.removeChild(oldCanvas);
    // Clear all event listeners to break references
    try { oldCanvas.onclick = null; } catch {}
    try { oldCanvas.onmousedown = null; } catch {}
    try { oldCanvas.onmousemove = null; } catch {}
    try { oldCanvas.oncontextmenu = null; } catch {}
    try { oldCanvas.onwheel = null; } catch {}
    // Force WebGL context disposal - try both webgl and webgl2
    try { 
      const gl = oldCanvas.getContext("webgl") || oldCanvas.getContext("webgl2");
      if (gl) {
        const ext = gl.getExtension('WEBGL_lose_context');
        if (ext) ext.loseContext();
      }
    } catch {}
    try { oldCanvas.parentNode.removeChild(oldCanvas); } catch {}
  }
  // DESTROY old scene/input if they exist (cleanup from previous mode)
  if (app.scene) {
    try { app.scene.reset(); } catch {}
    // If old scene had a destroy, remove its window listeners first
    if (typeof app.scene.destroy === "function") app.scene.destroy();
  }
  if (app.input) {
    app.input.destroy();
    app.input = null;
  }
  const stage = $("#arena-game-stage");
  app.scene = new Scene3D(stage);
  // Ensure game stage is visible (may be hidden if coming from lobby)
  stage.style.display = "block";
  stage.style.visibility = "visible";
  // Garantir que o canvas tenha dimensões corretas (100% do container)
  const canvas = stage.querySelector("canvas");
  if (canvas) {
    canvas.style.width = "100%";
    canvas.style.height = "100%";
    // Aplicar dimensões reais do container para o canvas
    canvas.width = stage.clientWidth;
    canvas.height = stage.clientHeight;
  }
  app.input = new Input(app.scene.renderer.domElement, {
    toWorld: (x, y) => app.scene.clientToGround(x, y),
  }, config.combat().cameraLocked);
  window.__hudScene = app.scene;
  // Reset cameraLocked to default for new game session
  // Ensures each new Arena/Drill game starts with predictable camera state
  config.patch("combat", { cameraLocked: true });
  const scene = app.scene;
  const input = app.input;
  input._cameraLocked = config.combat().cameraLocked;
  scene.setCameraConfig({ ...config.camera(), pitch: config.combat().cameraPitch });
  scene.reset();
  scene.resize();
  scene.setArena(ARENA);
  input.reset();

  let drill = null;
  let run;
  if (mode === 'online') {
    const info = onlineInfo || app.online || {};
    run = new OnlineVersusDrill({
      champion: champion1,
      champion2,
      role: info.role === 'p2' ? 'p2' : 'p1',
      isHost: info.host ?? info.role !== 'p2',
      serverAuthoritative: info.serverAuthoritative === true,
      abilitiesEnabled,
      rng,
      champions: app.champions,
    });
    console.log('[DEBUG] OnlineVersusDrill criado', {
      role: run.role,
      serverAuthoritative: run.serverAuthoritative,
      isHost: run.isHost,
      champion: champion1?.alias,
      champion2: champion2?.alias,
    });
    run.onMoveMarker = (x, y, color) => scene.showMoveMarker(x, y, color);
    run.onNetInput = (payload) => {
      const infoNow = app.online;
      if (!infoNow || !app.socket?.connected) return;
      app.socket.emit('player-input', {
        roomCode: infoNow.roomCode,
        role: infoNow.role,
        input: payload,
        timestamp: Date.now(),
      });
    };
    // No modo server-authoritative o servidor envia o estado para ambos;
    // o host não precisa (e não deve) enviar state-sync.
    if (!run.serverAuthoritative) {
      run.onSnapshot = (state) => {
        const infoNow = app.online;
        if (!infoNow || !app.socket?.connected) return;
        app.socket.emit('state-sync', {
          roomCode: infoNow.roomCode,
          role: infoNow.role,
          state,
        });
      };
    }
  } else {
    drill = buildVersusDrill(champion1, champion2, isBot, botDifficulty, powerupsEnabled, abilitiesEnabled, rng, app.champions);
    run = drill.create({
      champion: champion1,
      level: { index: 1, params: {} },
      rng,
      champions: app.champions,
    });
    if ("onMoveMarker" in run) {
      run.onMoveMarker = (x, y, color) => scene.showMoveMarker(x, y, color);
    }
  }

  const loop = new Loop(
    (dt) => {
      try { run.update(dt, input); } catch (e) { console.error("versus update error", e, e.stack); }
      maybeFinishSession();
    },
    () => {
      const now = performance.now();
      lastDelta = Math.min(0.1, (now - lastFrame) / 1000);
      lastFrame = now;
      const combat = config.combat();
      try { run.render(scene, { showRanges: combat.showRanges, dt: lastDelta, attackMoveActive: input.attackMoveActive, input }); } catch (e) { console.error("versus render error", e, e.stack); }
      updateCameraMode("drill", input);
      updateHud(run);
      // Placar de mortes visível da arena
      try {
        const pEl = $("#arena-score-player");
        const bEl = $("#arena-score-bot");
        if (pEl && bEl) {
          pEl.textContent = String(run.playerKills ?? 0);
          bEl.textContent = String(run.botKills ?? 0);
        }
      } catch {}
      // Painel de power-ups ativos do jogador
      try {
        const puContainer = $("#arena-active-powerups");
        if (puContainer) {
          const chips = [];
          const p = run.player;
          if (p && p.buffAttackSpeedTimer > 0) {
            chips.push(`<div class="powerup-chip"><span class="powerup-icon">⚡</span><span class="powerup-name">Vel. Ataque</span><span class="powerup-timer">${Math.ceil(p.buffAttackSpeedTimer)}s</span></div>`);
          }
          if (p && p.buffMoveSpeedTimer > 0) {
            chips.push(`<div class="powerup-chip"><span class="powerup-icon">👟</span><span class="powerup-name">Vel. Mov.</span><span class="powerup-timer">${Math.ceil(p.buffMoveSpeedTimer)}s</span></div>`);
          }
          if (p && p.buffRangeTimer > 0) {
            chips.push(`<div class="powerup-chip"><span class="powerup-icon">🎯</span><span class="powerup-name">Alcance</span><span class="powerup-timer">${Math.ceil(p.buffRangeTimer)}s</span></div>`);
          }
          if (p && p.buffVampTimer > 0) {
            chips.push(`<div class="powerup-chip"><span class="powerup-icon">⚔️🩸</span><span class="powerup-name">Vampirismo</span><span class="powerup-timer">${Math.ceil(p.buffVampTimer)}s</span></div>`);
          }
          if (p && p.debuffAttackSpeedTimer > 0) {
            chips.push(`<div class="powerup-chip is-debuff"><span class="powerup-icon">🏹↓</span><span class="powerup-name">Vel. Ataque</span><span class="powerup-timer">${Math.ceil(p.debuffAttackSpeedTimer)}s</span></div>`);
          }
          if (p && p.debuffMoveSpeedTimer > 0) {
            chips.push(`<div class="powerup-chip is-debuff"><span class="powerup-icon">👟↓</span><span class="powerup-name">Vel. Mov.</span><span class="powerup-timer">${Math.ceil(p.debuffMoveSpeedTimer)}s</span></div>`);
          }
          puContainer.innerHTML = chips.length ? chips.join("") : "";
        }
      } catch {}
      $("#arena-game-stage").classList.toggle("is-attackmove", input.attackMoveActive);
      input.endFrame();
    }
  );

  app.session = {
    drill,
    level: { index: 1 },
    run,
    scene,
    input,
    loop,
    ending: false,
    startedAt: performance.now(),
    online: mode === 'online',
    onlineInfo: onlineInfo || (mode === 'online' ? app.online : null),
  };
  app.sessionPaused = false;
  $("#pause-overlay").classList.remove("visible");
  gameState.session = app.session;
  lastFrame = performance.now();

  showScreen("arena");  // ← ADICIONADO: Ativa a screen do arena
  $("#hud-attributes")?.classList.remove("is-open");
  document.body.classList.add("arena-mode");

  const exitBtn = $("#arena-exit");
  if (exitBtn) exitBtn.textContent = "⏸ Pause";

  $("#hud-drill-name").textContent = mode === 'online'
    ? `Online — vs ${onlineInfo?.opponentName || 'Oponente'}`
    : "Versus — Bot";
  $("#hud-drill-level").textContent = "1 vs 1";
  const enemyLabel = $("#arena-score-enemy-label");
  if (enemyLabel) enemyLabel.textContent = mode === 'online' ? "Oponente" : "Bot";
  $("#global-hud").style.display = "block";
  // Esconder o botão "Sair" do HUD global na arena — a arena usa seu próprio Pause
  const drillExitOverlay = $("#drill-info-overlay-global");
  if (drillExitOverlay) drillExitOverlay.style.display = "none";
  updateHud(run);

  requestAnimationFrame(() => {
    scene.resize();
    scene.setArena(ARENA);
    loop.start();
  });
}

async function boot() {
  // Fonte da verdade: game-server (config, campeões, treinos persistidos).
  // Fallback offline: config/campeões/levels estáticos do client.
  app.rawChampions = [];
  let serverAvailable = false;
  let remoteTrainings = null;
  let remoteTuning = null;
  try {
    const { api, available } = await import("./api.js");
    serverAvailable = await available();
    if (serverAvailable) {
      // Config global primeiro: overrides de campeão/arena dependem dela.
      try {
        const remote = await api.config();
        if (remote?.web) {
          config.loadRemote(remote.web);
          console.log("[Main] config do servidor aplicada");
        }
        if (remote?.tuning) remoteTuning = remote.tuning;
      } catch (e) { console.warn("[Main] config do servidor indisponível:", e.message); }
      try {
        const remote = await api.champions();
        for (const c of remote) if (c.data) app.rawChampions.push(c.data);
        if (app.rawChampions.length) console.log(`[Main] ${app.rawChampions.length} campeões do servidor`);
      } catch (e) { console.warn("[Main] campeões do servidor indisponíveis:", e.message); }
      try {
        const list = await api.trainings();
        if (list?.length) {
          remoteTrainings = { trainings: {} };
          for (const t of list) remoteTrainings.trainings[t.key] = t;
          console.log(`[Main] ${list.length} treinos do servidor`);
        }
      } catch (e) { console.warn("[Main] treinos do servidor indisponíveis:", e.message); }
    }
  } catch (e) { console.warn("[Main] servidor indisponível, fallback local:", e.message); }

  if (!app.rawChampions.length) {
    const championFiles = ["./Ahri.js", "./Carry.js", "./Gunner.js", "./Dummy.js"];
    for (const file of championFiles) {
      try {
        const module = await import(`./champions/${file}`);
        const champName = Object.keys(module).find((k) => k !== "default");
        if (champName && module[champName]) app.rawChampions.push(module[champName]);
      } catch (err) { console.warn(`Falha ao carregar campeão ${file}:`, err); }
    }
  }
  app.champions = applyChampionOverrides(structuredClone(app.rawChampions));

  // Pré-carrega modelos no factory (suporta ambos formatos: .js legacy ou .engine.json)
  try {
    const { preloadChampions } = await import("./champions/index.js");
    preloadChampions(app.champions);
    const { getCacheInfo } = await import("./engine/champion-factory.js");
    console.log("[Main] Modelos pré-carregados:", getCacheInfo());
  } catch (err) {
    console.warn("Falha no pré-carregamento:", err);
  }

  app.kitingVersus = remoteTrainings;
  if (!app.kitingVersus) {
    try {
      const sgResponse = await fetch("./src/data/kitingVersus-levels.json");
      if (sgResponse.ok) app.kitingVersus = await sgResponse.json();
    } catch (err) {
      console.warn("Snapshot do Skill Gap indisponível; usando níveis locais.", err);
    }
  }

  // Overrides de balanceamento (aba Tuning) vêm do servidor quando existem.
  if (remoteTuning) {
    try { importOverrides(JSON.stringify(remoteTuning)); } catch {}
  }

  // Define o src inicial das imagens de campeão (respeita SERVER_URL para game-server remoto)
  const initialChamp = championByAlias(store.champion());
  if (initialChamp) {
    const src = championImageSrc(initialChamp.alias);
    for (const id of ["prev-art", "player-auth-art", "hud-portrait-img"]) {
      const el = document.getElementById(id);
      if (el) el.src = src;
    }
  }

  syncArena();
  rebuildDrills();
  window.__trainer = app;

  // Registra os campeões reais (com overrides aplicados) no ChampionRegistry.
  for (const champion of app.champions) {
    if (!championRegistry.has(champion.alias)) championRegistry.register(champion);
  }
  gameState.champions = app.champions;
  gameState.rawChampions = app.rawChampions;
  gameState.kitingVersus = app.kitingVersus;
  gameState.drills = app.drills;
  gameState.byId = app.byId;
  gameState.config = config;

  buildChampionSelect();
  renderMenu();
  bindGlobalEvents();
  bindArenaEvents();
  bindAdminLoginEvents();
  // O socket é usado apenas pelo matchmaking online (desativado no client hoje);
  // não abre conexão quando o servidor está offline.
  if (serverAvailable) initSocket().catch(() => {});

  app.admin = createAdmin({ app, onApply: applyConfig });

  // Progresso logado: servidor é a fonte da verdade. Depois de mesclar,
  // recalcula níveis liberados e redesenha o menu.
  if (serverAvailable) {
    store.syncFromServer().then((r) => {
      if (r?.synced) {
        store.reconcileUnlocks(app.drills);
        renderMenu();
      }
    }).catch(() => {});
  }

  // Estado inicial consistente (aba ativa, dataset usado pelo tema/header).
  showScreen("menu");
}

function rebuildDrills() {
  app.drills = buildDrills(app.champions, app.kitingVersus, config.state.modosDrills);
  app.byId = new Map(app.drills.map((d) => [d.id, d]));
}

function applyConfig() {
  app.champions = applyChampionOverrides(structuredClone(app.rawChampions));
  rebuildDrills();
  syncArena();
  if (app.scene) app.scene.setCameraConfig({ ...config.camera(), pitch: config.combat().cameraPitch });
  buildChampionSelect();
  renderMenu();
  // Tuning é dado de servidor quando o admin está autenticado nele.
  // Debounce: o painel aplica a cada campo editado.
  clearTimeout(configSyncTimer);
  configSyncTimer = setTimeout(() => {
    import("./api.js").then(({ getAdminToken, saveConfig }) => {
      if (!getAdminToken()) return;
      saveConfig({ web: config.state, tuning: loadOverrides() }).catch((err) => banner(`Config não salva no servidor: ${err.message}`, "bad"));
    }).catch(() => {});
  }, 600);
}

export function showScreen(id) {
  document.querySelectorAll(".screen").forEach((s) => s.classList.remove("is-active"));
  const screen = $(`#screen-${id}`);
  if (screen) screen.classList.add("is-active");
  document.body.dataset.screen = id;
  document.body.classList.toggle("is-ingame", id === "drill" || id === "arena");
  document.querySelectorAll(".main-nav .nav-tab").forEach((tab) => {
    tab.classList.toggle("is-active", tab.dataset.nav === id);
  });
  // Hide global HUD when leaving drill/arena screens
  if (id === "menu" || id === "champions" || id === "arena-lobby" || id === "arena-setup" || id === "stats" || id === "admin-login" || id === "admin") {
    $("#global-hud").style.display = "none";
  }
}

function buildChampionSelect() {
  const select = $("#champion-select");
  if (!select) return;
  select.innerHTML = "";
  for (const champion of app.champions) {
    const option = document.createElement("option");
    option.value = champion.alias;
    option.textContent = champion.name;
    select.appendChild(option);
  }
  select.value = store.champion();
  if (!select.value || !app.champions.some((c) => c.alias === select.value)) {
    select.value = app.champions[0].alias;
    store.setChampion(select.value);
  }
  select.onchange = () => {
    store.setChampion(select.value);
    renderChampionPicker();
    renderMenu();
  };
  renderChampionPicker();
}

function championByAlias(alias) {
  return app.champions.find((c) => c.alias === alias) || app.champions[0];
}

function championInitials(name) {
  return String(name || "?").replace(/[^A-Za-z0-9]/g, "").slice(0, 2).toUpperCase() || "?";
}

function championImageSrc(alias) {
  const serverUrl = SERVER_URL();
  const currentOrigin = typeof location !== "undefined" ? location.origin : "";
  // Quando o game-server está em um domínio diferente do cliente (ex: Vercel
  // apontando para game-server remoto via .env / ?server= / runtime-config),
  // as imagens dos campeões precisam vir do game-server, não do cliente estático.
  const base = serverUrl && serverUrl !== currentOrigin ? serverUrl : "";
  return `${base}/assets/champions/${encodeURIComponent(alias || "")}.png`;
}

/** Preenche um avatar (span/div) com a foto do campeão e fallback nas iniciais. */
function setChampionAvatar(el, champ) {
  if (!el) return;
  const initials = championInitials(champ?.name || champ?.alias);
  if (!champ?.alias) { el.textContent = initials; return; }
  el.innerHTML = "";
  const img = document.createElement("img");
  img.alt = "";
  img.loading = "lazy";
  img.decoding = "async";
  img.src = championImageSrc(champ.alias);
  img.addEventListener("error", () => {
    img.remove();
    el.textContent = initials;
  }, { once: true });
  el.appendChild(img);
}

function championAvatarNode(champ) {
  const avatar = document.createElement("span");
  avatar.className = "champ-avatar";
  setChampionAvatar(avatar, champ);
  return avatar;
}

function championRole(champ) {
  const roles = Array.isArray(champ?.roles) ? champ.roles.filter(Boolean) : [];
  if (roles.length) return roles.join(" / ");
  return champ?.stats?.isMelee ? "Corpo a corpo" : "Ataque à distância";
}

function updateHeaderChampion() {
  const champ = championByAlias(store.champion());
  if (!champ) return;
  const init = $("#header-champ-init");
  const name = $("#header-champ-name");
  setChampionAvatar(init, champ);
  if (name) name.textContent = champ.name;
  // Sincroniza também o campeão no menu lateral mobile
  const mInit = $("#mobile-header-champ-init");
  const mName = $("#mobile-header-champ-name");
  if (mInit) setChampionAvatar(mInit, champ);
  if (mName) mName.textContent = champ.name;
}

function renderChampionPreview(champ) {
  if (!champ) return;
  const role = $("#prev-role");
  const name = $("#prev-name");
  const desc = $("#prev-desc");
  if (role) role.textContent = championRole(champ);
  if (name) name.textContent = champ.name;
  const art = $("#prev-art");
  if (art && champ.alias) {
    art.src = championImageSrc(champ.alias);
    art.alt = `Arte de ${champ.name}`;
  }
  if (desc) {
    const s = champ.stats || {};
    const parts = [];
    if (champ.title) parts.push(champ.title);
    if (s.health) parts.push(`${Math.round(s.health)} de vida`);
    if (s.attackDamage) parts.push(`${Math.round(s.attackDamage)} de dano de ataque`);
    if (s.attackRange) parts.push(`${Math.round(s.attackRange)} de alcance`);
    desc.textContent = parts.length
      ? `${champ.name} — ${parts.join(", ")}.`
      : "Campeão pronto para treinos e Arena.";
  }
  const spellBySlot = new Map((champ.spells || []).map((spell) => [spell.slot, spell.name]));
  for (const slot of ["Q", "W", "E", "R"]) {
    const el = $(`#prev-${slot.toLowerCase()}`);
    if (el) el.textContent = spellBySlot.get(slot) || "—";
  }
  const statsEl = $("#prev-stats");
  if (statsEl) {
    const s = champ.stats || {};
    const rows = [
      ["Vida", Math.round(s.health || 0)],
      ["Dano", Math.round(s.attackDamage || 0)],
      ["Alcance", Math.round(s.attackRange || 0)],
      ["Vel. mov.", Math.round(s.movementSpeed || 0)],
    ];
    statsEl.replaceChildren(...rows.map(([label, value]) => {
      const row = document.createElement("div");
      row.className = "preview-stat";
      const key = document.createElement("span");
      key.textContent = label;
      const val = document.createElement("strong");
      val.textContent = String(value);
      row.append(key, val);
      return row;
    }));
  }
  const confirm = $("#confirm-champion");
  if (confirm) confirm.textContent = `CONFIRMAR ${String(champ.name).toUpperCase()}`;
}

function renderChampionPicker() {
  const grid = $("#champ-grid");
  if (!grid) { updateHeaderChampion(); return; }
  const query = ($("#champ-search")?.value || "").trim().toLowerCase();
  const selected = store.champion();
  const list = app.champions.filter((c) =>
    String(c.name || c.alias).toLowerCase().includes(query),
  );

  grid.replaceChildren();
  if (!list.length) {
    const empty = document.createElement("p");
    empty.className = "empty-state";
    empty.textContent = "Nenhum campeão encontrado.";
    grid.appendChild(empty);
  }
  for (const champ of list) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `champ-item${champ.alias === selected ? " is-selected" : ""}`;
    const avatar = championAvatarNode(champ);
    const label = document.createElement("span");
    label.className = "champ-name";
    label.textContent = champ.name;
    btn.append(avatar, label);
    btn.addEventListener("click", () => selectChampion(champ.alias));
    grid.appendChild(btn);
  }

  const count = $("#champ-count");
  if (count) count.textContent = `${list.length} ${list.length === 1 ? "campeão" : "campeões"}`;
  renderChampionPreview(championByAlias(selected));
  updateHeaderChampion();
}

function selectChampion(alias) {
  if (!app.champions.some((c) => c.alias === alias)) return;
  store.setChampion(alias);
  const select = $("#champion-select");
  if (select) select.value = alias;
  renderChampionPicker();
  renderMenu();
}

let championSelectReturn = "menu";

function navigateTo(id, returnTo = "menu") {
  if (id === "menu") { renderMenu(); showScreen("menu"); return; }
  if (id === "champions") { championSelectReturn = returnTo; renderChampionPicker(); showScreen("champions"); return; }
  if (id === "arena-setup") { renderArenaSetup(); showScreen("arena-setup"); return; }
  if (id === "stats") { renderStats(); showScreen("stats"); }
}

export function renderMenu() {
  const list = $("#drill-list");
  list.innerHTML = "";

  for (const drill of app.drills) {
    if (app.filter !== "all" && drill.category !== app.filter) continue;
    list.appendChild(renderDrillCard(drill));
  }

  renderSideChampion();
  renderProgressSummary();
}

function renderDrillCard(drill) {
  const card = document.createElement("article");
  card.className = "training-card";

  const unlocked = store.unlockedLevel(drill.id);
  const best = Math.max(
    0,
    ...drill.levels.map((lv) => store.levelRecord(drill.id, lv.index)?.best || 0),
  );

  card.innerHTML = `
    <div class="card-top">
      <div>
        <span class="tag-cat">${CATEGORY_LABEL[drill.category]}</span>
        <h3>${drill.name}</h3>
      </div>
      <span class="tag-lvl">${drill.levels.length} níveis</span>
    </div>
    <p class="training-subtitle">${drill.tagline}</p>
    <p class="training-desc">${drill.description}</p>
    <div class="levels-grid"></div>
  `;
  const grid = card.querySelector(".levels-grid");
  for (const level of drill.levels) {
    const record = store.levelRecord(drill.id, level.index);
    const btn = document.createElement("button");
    btn.className = "lvl-box";
    btn.type = "button";
    if (record) btn.classList.add("is-done");
    if (level.index === unlocked) btn.classList.add("is-current");
    if (level.index > unlocked) btn.disabled = true;
    btn.textContent = level.index;
    btn.title = record
      ? `Nível ${level.index} — recorde ${record.best}`
      : `Nível ${level.index}${level.index > unlocked ? " (bloqueado)" : ""}`;
    if (record?.best >= drill.unlockScore) {
      const pip = document.createElement("span");
      pip.className = "pip";
      btn.appendChild(pip);
    }
    btn.addEventListener("click", () => {
      // resolve novamente pelo id: os params podem ter mudado (tela de balanceamento)
      const freshDrill = app.byId.get(drill.id) || drill;
      const freshLevel = freshDrill.levels.find((lv) => Number(lv.index) === Number(level.index)) || level;
      openDrillDetailModal(freshDrill, freshLevel);
    });
    grid.appendChild(btn);
  }

  const footer = document.createElement("div");
  footer.className = "card-footer";
  const recordEl = document.createElement("span");
  recordEl.innerHTML = `Recorde <strong>${best}</strong>`;
  footer.appendChild(recordEl);

  const startIndex = Math.min(unlocked, drill.levels.length);
  const playBtn = document.createElement("button");
  playBtn.type = "button";
  playBtn.className = "btn-play-card";
  playBtn.textContent = `Iniciar Nível ${startIndex}`;
  playBtn.addEventListener("click", () => {
    const freshDrill = app.byId.get(drill.id) || drill;
    const freshLevel = freshDrill.levels.find((lv) => Number(lv.index) === Number(startIndex)) || freshDrill.levels[0];
    if (freshLevel) openDrillDetailModal(freshDrill, freshLevel);
  });
  footer.appendChild(playBtn);

  card.appendChild(footer);

  return card;
}

// ── Drill details modal ──
let drillDetailCurrent = { drill: null, level: null };

function openDrillDetailModal(drill, level) {
  drillDetailCurrent = { drill, level };

  const modal = $("#drill-detail-modal");
  const nameEl = $("#drill-detail-name");
  const descEl = $("#drill-detail-desc");
  const catEl = $("#drill-detail-category");
  const lvlCountEl = $("#drill-detail-levels");
  const gridEl = $("#drill-detail-levels-grid");

  if (nameEl) nameEl.textContent = drill.name;
  if (descEl) descEl.textContent = drill.description;
  if (catEl) catEl.textContent = CATEGORY_LABEL[drill.category] || "—";
  if (lvlCountEl) lvlCountEl.textContent = `${drill.levels.length} níveis`;

  // Renderiza seletor de níveis
  if (gridEl) {
    gridEl.innerHTML = "";
    for (const lv of drill.levels) {
      const record = store.levelRecord(drill.id, lv.index);
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "drill-detail-level-btn";
      if (record) btn.classList.add("is-done");
      if (lv.index === level.index) btn.classList.add("is-selected");
      if (lv.index > store.unlockedLevel(drill.id)) btn.disabled = true;
      btn.textContent = lv.index;
      btn.title = record
        ? `Nível ${lv.index} — recorde ${record.best}`
        : `Nível ${lv.index}${lv.index > store.unlockedLevel(drill.id) ? " (bloqueado)" : ""}`;
      btn.addEventListener("click", () => {
        drillDetailCurrent.level = lv;
        // Atualiza visual de seleção
        gridEl.querySelectorAll(".drill-detail-level-btn").forEach((b) => b.classList.remove("is-selected"));
        btn.classList.add("is-selected");
      });
      gridEl.appendChild(btn);
    }
  }

  modal?.classList.add("visible");
}

function closeDrillDetailModal() {
  $("#drill-detail-modal")?.classList.remove("visible");
  drillDetailCurrent = { drill: null, level: null };
}

function renderSideChampion() {
  // Store pode apontar para um campeão cujo payload veio sem stats (ex: Carry
  // antigo no banco). Cai para o primeiro com stats válidos.
  let champion = championByAlias(store.champion());
  if (!champion?.stats) champion = app.champions.find(c => c?.stats) || app.champions[0];
  if (!champion?.stats) return; // sem campeões carregados, não quebra o boot
  const s = champion.stats;
  const box = $("#side-champion");
  box.innerHTML = `
    <img src="./assets/champions/${encodeURIComponent(champion.alias)}.png" alt=""
         onerror="this.style.visibility='hidden'" />
    <div>
      <div class="name">${champion.name}</div>
      <div class="meta">${champion.title || championRole(champion)}</div>
    </div>
  `;

  const rows = [
    ["Vida", Math.round(s.health)],
    ["Dano de ataque", Math.round(s.attackDamage)],
    ["Alcance", Math.round(s.attackRange)],
    ["Velocidade de ataque", `${s.attackSpeed.toFixed(3)}`],
    ["Tempo de windup", `${(s.attackCastTime * 1000).toFixed(0)} ms`],
    ["Velocidade de movimento", Math.round(s.movementSpeed)],
    ["Armadura", Math.round(s.armor)],
    ["Resistência mágica", Math.round(s.magicResistance)],
  ];
  $("#progress-summary").innerHTML = `
    ${rows.map(([k, v]) => `<div class="stat-row"><span>${k}</span><span>${v}</span></div>`).join("")}
  `;
}

function renderProgressSummary() {
  const summary = store.summary();
  const drillsDone = app.drills.filter((d) =>
    d.levels.some((lv) => store.levelRecord(d.id, lv.index)?.best),
  ).length;
  const totalLevels = app.drills.reduce((n, d) => n + d.levels.length, 0);
  const doneLevels = app.drills.reduce(
    (n, d) => n + d.levels.filter((lv) => store.levelRecord(d.id, lv.index)).length,
    0,
  );
  const pct = totalLevels ? Math.round((doneLevels / totalLevels) * 100) : 0;

  const el = $("#progress-summary");
  el.innerHTML = `
    <div class="stat-row"><span>Treinos concluídos</span><span>${drillsDone}/${app.drills.length}</span></div>
    <div class="stat-row"><span>Níveis vencidos</span><span>${doneLevels}/${totalLevels}</span></div>
    <div class="stat-row"><span>Melhor pontuação</span><span>${summary.best}</span></div>
    <div class="stat-row"><span>Sessões</span><span>${summary.sessions}</span></div>
    <div class="bar"><i style="width:${pct}%"></i></div>
  `;
}

function startDrill(drill, level) {
  const champion = championByAlias(store.champion());
  const rng = makeRng((Date.now() ^ (Math.random() * 0xffffffff)) >>> 0);

  const runLevel = { ...level, params: applyDrillOverrides(drill.id, level.params) };

  let run;
  try {
    run = drill.create({ champion, level: runLevel, rng, champions: app.champions });
  } catch (err) {
    console.error("Falha ao criar o treino:", err);
    banner("Não foi possível iniciar este treino.", "bad");
    return;
  }

  // Show screen FIRST so container has dimensions
  showScreen("drill");
  // Painel de atributos mobile começa fechado em cada treino.
  $("#hud-attributes")?.classList.remove("is-open");

  // DESTROY old scene/input if they exist (cleanup from previous mode)
  // Remove old canvas/WebGL context para evitar acumulação de contexts (Chrome ~16 limit)
  const container = $("#game-stage");
  const oldCanvas = container.querySelector("canvas");
  if (oldCanvas) {
    container.removeChild(oldCanvas);
    // Clear all event listeners to break references
    try { oldCanvas.onclick = null; } catch {}
    try { oldCanvas.onmousedown = null; } catch {}
    try { oldCanvas.onmousemove = null; } catch {}
    try { oldCanvas.oncontextmenu = null; } catch {}
    try { oldCanvas.onwheel = null; } catch {}
    // Force WebGL context disposal
    try { oldCanvas.getContext("webgl")?.dispose(); } catch {}
    try { oldCanvas.getContext("webgl2")?.dispose(); } catch {}
    // Null out the dom element completely
    try { container.removeChild(oldCanvas); } catch {}
  }
  // DESTROY old scene/input if they exist (cleanup from previous mode)
  if (app.scene) {
    try { app.scene.reset(); } catch {}
    // If old scene had a destroy, remove its window listeners first
    if (typeof app.scene.destroy === "function") app.scene.destroy();
  }
  if (app.input) {
    app.input.destroy();
    app.input = null;
  }

  const stage = $("#game-stage");
  app.scene = new Scene3D(stage);
  app.input = new Input(app.scene.renderer.domElement, {
    toWorld: (x, y) => app.scene.clientToGround(x, y),
  }, config.combat().cameraLocked);
  window.__hudScene = app.scene;
  // Reset cameraLocked to default for new game session
  config.patch("combat", { cameraLocked: true });
  const scene = app.scene;
  const input = app.input;
  input._cameraLocked = config.combat().cameraLocked;
  scene.setCameraConfig({ ...config.camera(), pitch: config.combat().cameraPitch });
  scene.reset();
  scene.resize();
  scene.setArena(run.world.arena);
  input.reset();
  if ("onMoveMarker" in run) {
    run.onMoveMarker = (x, y, color) => scene.showMoveMarker(x, y, color);
  }

  const loop = new Loop(
    (dt) => {
      try { run.update(dt, input); } catch (e) { console.error("drill update error", e, e.stack); }
      if (run.finished && app.session && !app.session.ending) {
        app.session.ending = true;
        finishDrill();
      }
    },
    () => {
      const now = performance.now();
      lastDelta = Math.min(0.1, (now - lastFrame) / 1000);
      lastFrame = now;
      const combat = config.combat();
      try { run.render(scene, { showRanges: combat.showRanges, dt: lastDelta, attackMoveActive: input.attackMoveActive, input }); } catch (e) { console.error("drill render error", e, e.stack); }
      updateCameraMode("drill", input);
      updateHud(run);
      $("#game-stage").classList.toggle("is-attackmove", input.attackMoveActive);
      input.endFrame();
    },
  );

  app.session = { drill, level, run, scene, input, loop, ending: false, startedAt: performance.now() };
  app.sessionPaused = false;
  $("#pause-overlay").classList.remove("visible");
  gameState.session = app.session;
  lastFrame = performance.now();

  $("#hud-drill-name").textContent = drill.name;
  $("#hud-drill-level").textContent = `Nível ${level.index}`;
  const hintEl = $("#drill-hint");
  if (hintEl) hintEl.textContent = hintFor(drill);
  $("#global-hud").style.display = "block";
  updateHud(run);

  requestAnimationFrame(() => {
    scene.resize();
    scene.setArena(run.world.arena);
    loop.start();
  });
}

function hintFor(drill) {
  return drill.hint || "WASD para mover, clique para atacar, botão direito para andar até o ponto.";
}

function finishDrill() {
  if (!app.session) return;
  if (app.session.input) app.session.input.destroy();
  app.session.loop.stop();
  // Clean up scene/input
  if (app.scene) {
    try { app.scene.reset(); } catch {}
    app.scene = null;
  }
  if (app.input) {
    app.input = null;
  }
  const result = app.session.run.result();
  result.stats.duration = app.session.run.duration;
  const session = app.session;
  const outcome = store.recordResult(session.drill.id, session.level.index, result.score, result.stats, session.drill.unlockScore);

  app.session = null;
  gameState.session = null;
  $("#global-hud").style.display = "none";

  showResults(session.drill, session.level, result, outcome);
}

function abortDrill() {
  if (!app.session) return;
  if (app.session.online) leaveOnlineSession();
  if (app.session.input) app.session.input.destroy();
  app.session.loop.stop();
  app.sessionPaused = false;
  // Clean up scene/input
  if (app.scene) {
    try { app.scene.reset(); } catch {}
    app.scene = null;
  }
  if (app.input) {
    app.input = null;
  }
  app.session = null;
  gameState.session = null;
  $("#pause-overlay").classList.remove("visible");
  $("#global-hud").style.display = "none";
  renderMenu();
  showScreen("menu");
}

export function showResults(drill, level, result, outcome) {
  $("#results-drill").textContent = `${drill.name} — nível ${level.index}`;
  $("#results-score").textContent = result.score;
  $("#results-verdict").textContent = result.verdict;
  $("#results-medal").textContent = medalFor(result.score);

  $("#results-breakdown").innerHTML = result.breakdown
    .map(
      (b) => `
      <div class="bd-row">
        <span class="bd-name">${b.name} <small style="opacity:.7">${b.detail || ""}</small></span>
        <span class="bd-val">${b.display}</span>
      </div>
      <div class="bd-track"><i style="width:${Math.round((b.value || 0) * 100)}%;background:${b.color}"></i></div>
    `,
    )
    .join("");

  $("#results-stats").innerHTML = Object.entries(result.stats || {})
    .filter(([key]) => key !== "duration")
    .map(([key, value]) => `<div class="stat-row"><span>${statLabel(key)}</span><span>${value}</span></div>`)
    .join("");

  drawHistory(drill);

  const nextLevel = level.index + 1;
  const hasNext = nextLevel <= drill.levels.length;
  const nextBtn = $("#results-next");
  nextBtn.style.display = hasNext ? "" : "none";
  nextBtn.disabled = !hasNext;
  nextBtn.textContent = outcome.unlockedNext
    ? `Nível ${nextLevel} desbloqueado →`
    : `Próximo nível (${nextLevel})`;

  $("#results-retry").onclick = () => startDrill(drill, level);
  $("#results-next").onclick = () => {
    if (hasNext) startDrill(drill, drill.levels[nextLevel - 1]);
  };
  $("#results-menu").onclick = () => {
    app.session = null;
    renderMenu();
    showScreen("menu");
  };

  showScreen("results");
}

const STAT_LABELS = {
  orders: "Comandos dados",
  casts: "Habilidades usadas",
  attacksLanded: "Ataques acertados",
  attacksStarted: "Ataques tentados",
  attacksResolved: "Golpes resolvidos",
  damageDealt: "Dano causado",
  damageTaken: "Dano recebido",
  hitsTaken: "Vezes atingido",
  kills: "Alvos eliminados",
  timeInDanger: "Tempo em risco (s)",
  repositioned: "Reposicionamentos",
  casts: "Lançamentosenemy",
  dodges: "Esquivas",
  hits: "Vezes atingido",
  punishes: "Contragolpes",
  avgReactionMs: "Reação média (ms)",
};

function statLabel(key) {
  if (key === "casts") return "Lançamentos";
  return STAT_LABELS[key] || key;
}

function medalFor(score) {
  if (score >= 90) return "🏆";
  if (score >= 80) return "🥈";
  if (score >= 65) return "🥉";
  return "◔";
}

function drawHistory(drill) {
  const canvas = $("#results-chart-canvas");
  const ctx = canvas.getContext("2d");
  const w = canvas.width;
  const h = canvas.height;
  ctx.clearRect(0, 0, w, h);
  ctx.fillStyle = "#0f141c";
  ctx.fillRect(0, 0, w, h);

  const history = store.history(drill.id);
  if (history.length < 2) {
    ctx.fillStyle = "#61708a";
    ctx.font = "13px 'Segoe UI', sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("Faça mais algumas tentativas para ver o gráfico", w / 2, h / 2);
    return;
  }

  const scores = history.map((x) => x.score);
  const max = Math.max(100, ...scores);
  const min = Math.min(0, ...scores);
  const pad = 16;
  const stepX = (w - pad * 2) / (scores.length - 1);

  ctx.strokeStyle = "rgba(120,160,210,.12)";
  ctx.lineWidth = 1;
  for (let i = 0; i <= 4; i++) {
    const y = pad + ((h - pad * 2) * i) / 4;
    ctx.beginPath();
    ctx.moveTo(pad, y);
    ctx.lineTo(w - pad, y);
    ctx.stroke();
  }

  const ty = h - pad - (drill.unlockScore / max) * (h - pad * 2);
  ctx.strokeStyle = "rgba(70,211,154,.45)";
  ctx.setLineDash([4, 4]);
  ctx.beginPath();
  ctx.moveTo(pad, ty);
  ctx.lineTo(w - pad, ty);
  ctx.stroke();
  ctx.setLineDash([]);

  ctx.beginPath();
  scores.forEach((score, i) => {
    const x = pad + stepX * i;
    const y = h - pad - (score / max) * (h - pad * 2);
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  });
  ctx.strokeStyle = "#4ea1ff";
  ctx.lineWidth = 2;
  ctx.stroke();

  ctx.fillStyle = "#4ea1ff";
  scores.forEach((score, i) => {
    const x = pad + stepX * i;
    const y = h - pad - (score / max) * (h - pad * 2);
    ctx.beginPath();
    ctx.arc(x, y, 3, 0, Math.PI * 2);
    ctx.fill();
  });
}



function renderStats() {
  const summary = store.summary();
  const body = $("#stats-body");
  const rows = summary.rows.slice(0, 40);

  body.innerHTML = `
    <div>
      <h3>Resumo</h3>
      <div class="stat-row"><span>Sessões</span><span>${summary.sessions}</span></div>
      <div class="stat-row"><span>Melhor pontuação</span><span>${summary.best}</span></div>
      <div class="stat-row"><span>Níveis tentados</span><span>${rows.length}</span></div>
    </div>
    <div>
      <h3>Por nível</h3>
      <table class="stats-table">
        <thead><tr><th>Treino</th><th>Nível</th><th class="num">Melhor</th><th class="num">Tentativas</th></tr></thead>
        <tbody>
          ${
            rows.length
              ? rows
                  .map((r) => {
                    const drill = app.byId.get(r.drillId);
                    return `<tr>
                      <td>${drill ? drill.name : r.drillId}</td>
                      <td>${r.level}</td>
                      <td class="num">${r.best}</td>
                      <td class="num">${r.attempts}</td>
                    </tr>`;
                  })
                  .join("")
              : '<tr><td colspan="4" style="color:var(--muted)">Nenhuma tentativa registrada.</td></tr>'
          }
        </tbody>
      </table>
    </div>
  `;
}

function bindGlobalEvents() {
  document.querySelectorAll(".main-nav .nav-tab").forEach((tab) => {
    tab.addEventListener("click", () => navigateTo(tab.dataset.nav));
  });
  $("#header-champ-pill")?.addEventListener("click", () => navigateTo("champions"));

  // ── Mobile sidebar menu ──
  const hamburger = $("#nav-hamburger");
  const hamburgerClose = $("#nav-hamburger-close");
  const sidebarOverlay = $("#mobile-sidebar-overlay");
  const sidebar = $("#mobile-sidebar");

  function toggleMobileSidebar() {
    const open = !sidebar?.classList.contains("open");
    if (sidebar) sidebar.classList.toggle("open", open);
    if (sidebarOverlay) sidebarOverlay.classList.toggle("open", open);
    if (hamburger) hamburger.setAttribute("aria-expanded", String(open));
    document.body.style.overflow = open ? "hidden" : "";
  }
  hamburger?.addEventListener("click", toggleMobileSidebar);
  hamburgerClose?.addEventListener("click", toggleMobileSidebar);
  sidebarOverlay?.addEventListener("click", toggleMobileSidebar);

  document.querySelectorAll(".mobile-nav-tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      navigateTo(tab.dataset.nav);
      toggleMobileSidebar();
    });
  });

  $("#mobile-header-champ-pill")?.addEventListener("click", () => {
    navigateTo("champions");
    toggleMobileSidebar();
  });
  $("#mobile-open-login")?.addEventListener("click", async () => {
    toggleMobileSidebar();
    const { api, getToken } = await import("./api.js");
    if (getToken()) {
      if (window.confirm("Sair da conta atual?")) {
        await api.logout();
        $("#open-login").textContent = "Entrar";
        $("#mobile-open-login").textContent = "Entrar";
        banner("Você saiu da conta.", "ok");
      }
      return;
    }
    openPlayerAuth({ message: "Entre com sua conta do servidor para jogar online." });
  });
  $("#mobile-open-help")?.addEventListener("click", () => {
    toggleMobileSidebar();
    const helpModal = $("#help-modal");
    helpModal?.classList.add("visible");
  });

  $("#side-open-champions")?.addEventListener("click", () => navigateTo("champions"));
  $("#arena-open-champions")?.addEventListener("click", () => navigateTo("champions", "arena-setup"));
  $("#champ-search")?.addEventListener("input", () => renderChampionPicker());
  $("#confirm-champion")?.addEventListener("click", () => {
    const returnTo = championSelectReturn;
    championSelectReturn = "menu";
    if (returnTo === "arena-setup") {
      const select = $("#arena-p1-champion");
      if (select) select.value = store.champion();
      updateArenaPlayerCard();
      showScreen("arena-setup");
      return;
    }
    renderMenu();
    showScreen("menu");
  });

  const helpModal = $("#help-modal");
  $("#open-help")?.addEventListener("click", () => {
    const serverEl = $("#help-server-url");
    if (serverEl) {
      import("./api.js")
        .then(({ SERVER_URL }) => { serverEl.textContent = SERVER_URL(); })
        .catch(() => {});
    }
    helpModal?.classList.add("visible");
  });
  $("#help-close")?.addEventListener("click", () => helpModal?.classList.remove("visible"));
  helpModal?.addEventListener("click", (e) => {
    if (e.target === helpModal) helpModal.classList.remove("visible");
  });

  // ── Drill details modal ──
  $("#drill-detail-close")?.addEventListener("click", closeDrillDetailModal);
  $("#drill-detail-cancel")?.addEventListener("click", closeDrillDetailModal);
  $("#drill-detail-start")?.addEventListener("click", () => {
    const { drill, level } = drillDetailCurrent;
    if (!drill || !level) return;
    closeDrillDetailModal();
    const freshDrill = app.byId.get(drill.id) || drill;
    const freshLevel = freshDrill.levels.find((lv) => Number(lv.index) === Number(level.index)) || level;
    startDrill(freshDrill, freshLevel);
  });
  $("#drill-detail-modal")?.addEventListener("click", (e) => {
    if (e.target === $("#drill-detail-modal")) closeDrillDetailModal();
  });

  document.querySelectorAll("#drill-filters .chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      document.querySelectorAll("#drill-filters .chip").forEach((c) => c.classList.remove("is-on"));
      chip.classList.add("is-on");
      app.filter = chip.dataset.filter;
      renderMenu();
    });
  });

  $("#drill-exit").addEventListener("click", abortDrill);

  $("#open-stats").addEventListener("click", () => {
    renderStats();
    showScreen("stats");
  });
  $("#open-admin").addEventListener("click", () => {
    if (requireAdminAuth()) {
      app.admin?.render();
      showScreen("admin");
    }
  });
  // Login no game-server (Campeões/Progresso vêm do servidor quando logado).
  const loginBtn = $("#open-login");
  if (loginBtn) loginBtn.addEventListener("click", async () => {
    try {
      const { api, getToken } = await import("./api.js");
      if (getToken()) {
        if (window.confirm("Sair da conta atual?")) {
          await api.logout();
          loginBtn.textContent = "Entrar";
          banner("Você saiu da conta.", "ok");
        }
        return;
      }
      openPlayerAuth({
        message: "Entre com sua conta do servidor. Ainda não tem conta? Use \"Criar conta\".",
      });
    } catch (e) { banner("Servidor indisponível — jogando offline", "bad"); }
  });

  // Modais online: conta do jogador, fila e confirmação de partida.
  // Auth modal: abrir/fechar alternando login/cadastro
  $("#player-auth-x")?.addEventListener("click", closePlayerAuth);
  $("#player-auth-toggle-pass")?.addEventListener("click", (ev) => {
    const input = document.querySelector('#player-auth-password');
    const btn = ev.currentTarget;
    if (!input) return;
    const showing = input.type === 'text';
    input.type = showing ? 'password' : 'text';
    btn.textContent = showing ? 'Mostrar' : 'Ocultar';
  });
  $("#player-auth-form")?.addEventListener("submit", (ev) => {
    ev.preventDefault();
    submitPlayerAuth(false);
  });
  $("#player-auth-register")?.addEventListener("click", () => submitPlayerAuth(true));
  $("#player-auth-cancel")?.addEventListener("click", closePlayerAuth);
  $("#online-queue-cancel")?.addEventListener("click", cancelOnlineQueue);
  $("#online-match-confirm")?.addEventListener("click", confirmOnlineMatch);
  $("#online-match-cancel")?.addEventListener("click", cancelOnlineQueue);
  $("#admin-close").addEventListener("click", () => showScreen("menu"));
  $("#admin-password-toggle")?.addEventListener("click", (ev) => {
    const input = document.querySelector('#admin-password');
    const btn = ev.currentTarget;
    if (!input) return;
    const showing = input.type === 'text';
    input.type = showing ? 'password' : 'text';
    btn.textContent = showing ? 'Mostrar' : 'Ocultar';
  });
  $("#stats-close").addEventListener("click", () => showScreen("menu"));
  $("#stats-reset").addEventListener("click", () => {
    if (confirm("Apagar todo o progresso salvo neste navegador?")) {
      store.reset();
      buildChampionSelect();
      renderMenu();
      showScreen("menu");
    }
  });

  // Mobile: toggle de atributos + fullscreen + ataque (cluster Wild Rift).
  $("#mobile-attrs-toggle")?.addEventListener("click", () => {
    $("#hud-attributes")?.classList.toggle("is-open");
  });
  $("#mobile-fullscreen")?.addEventListener("click", async () => {
    try {
      const el = document.documentElement;
      if (document.fullscreenElement) {
        try { screen.orientation?.unlock?.(); } catch {}
        await document.exitFullscreen();
      } else if (el.requestFullscreen) {
        await el.requestFullscreen();
        // Celular: jogo foi desenhado para paisagem.
        try { await screen.orientation?.lock?.("landscape"); } catch {}
      }
    } catch {}
  });
  // O ataque básico mobile é controlado em src/ui/hud.js (bindAttackButton):
  // toque = alvo mais próximo; arrastar = seleção manual; sem auto-perseguição.

  ["#hud-stats", "#arena-hud-stats"].forEach((sel) => {
    const el = document.querySelector(sel);
    if (!el) return;
    el.classList.add("hud-status", "hud-status--right");
  });

  const hudStatusToggle = document.getElementById("hud-status-toggle");
  if (hudStatusToggle) {
    hudStatusToggle.addEventListener("click", (ev) => {
      ev.preventDefault();
      ev.stopPropagation();
      app.hudStatusRetracted = !app.hudStatusRetracted;
      const side = app.hudStatusRetracted ? "left" : "right";
      ["#hud-stats", "#arena-hud-stats"].forEach((sel) => {
        const el = document.querySelector(sel);
        if (!el) return;
        el.classList.remove("hud-status", "hud-status--right", "hud-status--left");
        el.classList.add("hud-status", side === "left" ? "hud-status--left" : "hud-status--right");
      });
      hudStatusToggle.textContent = side === "left" ? "\u2190" : "\u2192";
    });
  }

  // Pause-resume button
  const pauseResumeBtn = $("#pause-resume");
  if (pauseResumeBtn) {
    pauseResumeBtn.addEventListener("click", () => {
      if (app.session && !app.sessionPaused) {
        app.session.loop.stop();
        app.sessionPaused = true;
        $("#pause-overlay").classList.add("visible");
      } else if (app.sessionPaused) {
        app.session.loop.start();
        app.sessionPaused = false;
        $("#pause-overlay").classList.remove("visible");
      }
    });
  }

  // Pause-restart button
  const pauseRestartBtn = $("#pause-restart");
  if (pauseRestartBtn) {
    pauseRestartBtn.addEventListener("click", () => {
      if (app.session) {
        abortDrill();
        startDrill(app.session.drill, app.session.level);
      }
    });
  }

  // Pause-menu button
  const pauseMenuBtn = $("#pause-menu");
  if (pauseMenuBtn) {
    pauseMenuBtn.addEventListener("click", () => {
      if (app.session) {
        abortDrill();
        renderMenu();
        showScreen("menu");
      }
    });
  }

  // Pause state per session
  app.sessionPaused = false;

  window.addEventListener("keydown", (e) => {
    if (e.code !== "Escape") return;

    const isDrillSession = !!app.session && !app.sessionPaused;

    if (isDrillSession) {
      app.session.loop.stop();
      app.sessionPaused = true;
      $("#pause-overlay").classList.add("visible");
    } else if (app.sessionPaused) {
      app.session.loop.start();
      app.sessionPaused = false;
      $("#pause-overlay").classList.remove("visible");
    }
  });

  document.addEventListener("contextmenu", (e) => {
    if (app.session) e.preventDefault();
  }, true);
  document.addEventListener("mousedown", (e) => {
    if (app.session && e.button === 2) e.preventDefault();
  }, true);

  window.addEventListener("resize", () => {
    if (app.session) {
      app.session.scene.resize();
      app.session.scene.setArena(app.session.run.world.arena);
    }
  });
}

let arenaMode = "bot";

function setArenaMode(mode) {
  arenaMode = mode === "pvp" ? "pvp" : "bot";
  const isBot = arenaMode === "bot";
  $("#arena-mode-bot")?.classList.toggle("is-active", isBot);
  $("#arena-mode-pvp")?.classList.toggle("is-active", !isBot);
  const botConfig = $("#enemy-bot-config");
  const pvpConfig = $("#enemy-pvp-config");
  if (botConfig) botConfig.style.display = isBot ? "" : "none";
  if (pvpConfig) pvpConfig.style.display = isBot ? "none" : "block";
  const startBot = $("#arena-start-bot");
  const startOnline = $("#arena-start-online");
  if (startBot) startBot.style.display = isBot ? "" : "none";
  if (startOnline) {
    startOnline.style.display = isBot ? "none" : "";
    // Se não estiver logado, desabilita o botão de fila online
    const loggedIn = !!getToken();
    startOnline.disabled = !loggedIn;
    startOnline.title = loggedIn
      ? ""
      : "É preciso fazer login para jogar online.";
  }
  const note = $("#arena-mode-note");
  if (note) {
    note.textContent = isBot
      ? "Partida contra bot: simulação local."
      : "Partida online: simulação autoritativa no game-server.";
  }
  // Mensagem de requisito de login no lado do oponente (PvP)
  const req = $("#enemy-pvp-config")?.querySelector(".online-requirement");
  if (req && !isBot) {
    req.textContent = !!getToken()
      ? "Conta logada. Pode entrar na fila online."
      : "Faça login para jogar online.";
  }
}

function updateArenaPlayerCard() {
  const p1Select = $("#arena-p1-champion");
  const champ = championByAlias(p1Select?.value || store.champion());
  if (!champ) return;
  const name = $("#arena-player-name");
  const init = $("#arena-player-init");
  if (name) name.textContent = champ.name;
  setChampionAvatar(init, champ);
}

function updateArenaBotCard() {
  const botSelect = $("#arena-bot-champion");
  const champ = championByAlias(botSelect?.value);
  if (!champ) return;
  setChampionAvatar($("#arena-bot-init"), champ);
}

function bindArenaEvents() {
  const openArenaBtn = $("#open-arena");
  if (openArenaBtn) openArenaBtn.addEventListener("click", () => {
    renderArenaSetup();
    showScreen("arena-setup");
  });
  
  const closeBtn = $("#arena-setup-close");
  if (closeBtn) closeBtn.addEventListener("click", () => showScreen("menu"));
  
  const diffSel = $("#arena-bot-difficulty");
  if (diffSel) diffSel.addEventListener("change", () => {});
  
  const startBotBtn = $("#arena-start-bot");
  if (startBotBtn) startBotBtn.addEventListener("click", () => startVersus({ isBot: true, mode: 'bot' }));
  
  const startOnlineBtn = $("#arena-start-online");
  if (startOnlineBtn) startOnlineBtn.addEventListener("click", () => {
    startOnlineQueue();
  });
  
  const exitBtn = $("#arena-exit");
  if (exitBtn) {
    exitBtn.addEventListener("click", () => {
      if (app.sessionPaused) {
        // Resume game
        app.sessionPaused = false;
        exitBtn.textContent = "⏸ Pause";
        $("#pause-overlay").classList.remove("visible");
        if (app.session.loop) app.session.loop.start();
      } else {
        // Pause game
        app.sessionPaused = true;
        exitBtn.textContent = "▶ Continuar";
        $("#pause-overlay").classList.add("visible");
        if (app.session.loop) app.session.loop.stop();
      }
    });
  }
  
  const rematchBtn = $("#arena-result-modal .modal-rematch");
  if (rematchBtn) rematchBtn.addEventListener("click", () => {
    hideArenaResultModal();
    rematchLastVersus();
  });
  
  const menuBtn = $("#arena-result-modal .modal-menu");
  if (menuBtn) menuBtn.addEventListener("click", () => {
    hideArenaResultModal();
    renderMenu();
    showScreen("menu");
  });

  // Botões da tela de resultados da arena (screen-arena-results)
  const arenaResultsRematch = $("#arena-results-rematch");
  if (arenaResultsRematch) {
    arenaResultsRematch.addEventListener("click", () => {
      rematchLastVersus();
    });
  }
  const arenaResultsMenu = $("#arena-results-menu");
  if (arenaResultsMenu) {
    arenaResultsMenu.addEventListener("click", () => {
      renderMenu();
      showScreen("menu");
      const drillExitOverlay = $("#drill-info-overlay-global");
      if (drillExitOverlay) drillExitOverlay.style.display = "";
    });
  }

  $("#arena-mode-bot")?.addEventListener("click", () => setArenaMode("bot"));
  $("#arena-mode-pvp")?.addEventListener("click", () => setArenaMode("pvp"));
  setArenaMode(arenaMode);
}

function renderArenaSetup() {
  const mainChampion = store.champion();
  
  const botSelect = $("#arena-bot-champion");
  if (botSelect) {
    botSelect.innerHTML = "";
    for (const champion of app.champions) {
      const option = document.createElement("option");
      option.value = champion.alias;
      option.textContent = champion.name;
      botSelect.appendChild(option);
    }
    botSelect.value = app.champions[1]?.alias || app.champions[0].alias;
    botSelect.onchange = () => updateArenaBotCard();
    updateArenaBotCard();
  }
  
  const p1Select = $("#arena-p1-champion");
  if (p1Select) {
    p1Select.innerHTML = "";
    for (const champion of app.champions) {
      const o1 = document.createElement("option");
      o1.value = champion.alias;
      o1.textContent = champion.name;
      p1Select.appendChild(o1);
    }
    p1Select.value = mainChampion;
    p1Select.onchange = () => updateArenaPlayerCard();
    updateArenaPlayerCard();
  }

  setArenaMode(arenaMode);
}

function startArena(opts) {
  startVersus(opts);
}

function finishVersus(run) {
  if (!app.session) return;
  const wasOnline = !!app.session.online;
  const onlineInfo = app.session.onlineInfo || app.online;
  app.sessionPaused = false;
  $("#pause-overlay")?.classList.remove("visible");
  if (wasOnline) {
    const localRole = run.localRole || onlineInfo?.role || 'p1';
    let winnerRole = null;
    if (run.outcome === 'victory') winnerRole = localRole;
    else if (run.outcome === 'defeat') winnerRole = localRole === 'p1' ? 'p2' : 'p1';
    try {
      if (app.socket?.connected && !app.online?.ended) app.socket.emit('match-end', { winnerRole });
    } catch {}
    resetOnlineFlow();
  }
  if (app.session.input) app.session.input.destroy();
  const { loop } = app.session;
  try { loop.stop(); } catch {}
  // Clean up scene/input
  if (app.scene) {
    try { app.scene.reset(); } catch {}
    app.scene = null;
  }
  if (app.input) {
    app.input = null;
  }
  app.session = null;
  gameState.session = null;
  $("#global-hud").style.display = "none";
  document.body.classList.remove("arena-mode");
  // Mostrar tela de resultados da arena em vez de ir direto para o menu
  showArenaResults(run);
}

function showArenaResults(run) {
  const result = run.result();
  const scoreEl = $("#arena-results-score");
  const verdictEl = $("#arena-results-verdict");
  const medalEl = $("#arena-results-medal");
  const detailsEl = $("#arena-results-details");

  if (scoreEl) scoreEl.textContent = `${result.stats.playerKills ?? 0} x ${result.stats.botKills ?? 0}`;
  if (verdictEl) verdictEl.textContent = result.verdict;
  if (medalEl) medalEl.textContent = result.stats.playerKills >= result.stats.botKills ? "🏆" : "💀";
  const modeEl = $("#arena-results-mode");
  if (modeEl) modeEl.textContent = run.online ? "Arena Online" : "Arena";

  if (detailsEl) {
    detailsEl.innerHTML = result.breakdown
      .map(
        (b) => `
      <div class="bd-row">
        <span class="bd-name">${b.name} <small style="opacity:.7">${b.detail || ""}</small></span>
        <span class="bd-val">${b.display}</span>
      </div>
    `,
      )
      .join("");
  }

  renderMenu();
  showScreen("arena-results");
}

function leaveOnlineSession() {
  try {
    if (app.socket?.connected) app.socket.emit('cancel-match');
  } catch {}
  resetOnlineFlow();
}

function rematchLastVersus() {
  const last = app.lastVersusSettings || { isBot: true, mode: 'bot' };
  if (last.mode === 'online') {
    renderArenaSetup();
    showScreen('arena-setup');
    startOnlineQueue();
    return;
  }
  startVersus(last);
}

function abortVersus() {
  if (!app.session) return;
  if (app.session.online) leaveOnlineSession();
  if (app.session.input) app.session.input.destroy();
  app.session.loop.stop();
  app.sessionPaused = false;
  // Clean up scene/input
  if (app.scene) {
    try { app.scene.reset(); } catch {}
    app.scene = null;
  }
  if (app.input) {
    app.input = null;
  }
  app.session = null;
  gameState.session = null;
  document.body.classList.remove("arena-mode");
  // Restaurar o botão "Sair" do HUD global ao sair da arena
  const drillExitOverlay = $("#drill-info-overlay-global");
  if (drillExitOverlay) drillExitOverlay.style.display = "";
  $("#pause-overlay").classList.remove("visible");
  $("#global-hud").style.display = "none";
  renderMenu();
  showScreen("menu");
}

function startOnlineLobby(opts) {
  // Online lobby removed; versus mode runs locally.
}

function abortArena() {
  abortVersus();
}

function finishArena() {
  if (!app.session) return;
  if (app.session.input) app.session.input.destroy();
  const { loop } = app.session;
  try { loop.stop(); } catch {}
  if (app.scene) {
    try { app.scene.reset(); } catch {}
    app.scene = null;
  }
  if (app.input) {
    app.input = null;
  }
  app.session = null;
  gameState.session = null;
  gameState.arenaSession = null;
  $("#global-hud").style.display = "none";
  renderMenu();
  showScreen("menu");
}

function hideArenaResultModal() {
  // No result modal for versus mode.
}

function getChampionEmoji(alias) {
  const emojis = {
    Ezreal: '🏹', Caitlyn: '🎯', Ashe: '🏹', Jinx: '💥',
    Kaisa: '🦋', Lucian: '🔫', MissFortune: '🔫', Tristana: '🚀',
    Vayne: '🌙', Varus: '🏹', Xayah: '🪶', Aphelios: '🌙',
    Ahri: '🦊', Morgana: '🌑', Lux: '✨', Brand: '🔥',
    Thresh: '⛓️', Nautilus: '⚓', Blitzcrank: '🤖', Ekko: '⏰',
    Annie: '🧸', Zed: '🗡️', Syndra: '🔮', Velkoz: '👁️'
  };
  return emojis[alias] || '❓';
}

boot();


