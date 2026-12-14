/**
 * Tela de loading da transição menu → gameplay.
 *
 * O client virou "menu": ao iniciar um treino ou a arena os dados autoritativos
 * são baixados do game-server. Esta tela cobre essa espera (e a preparação da
 * partida) e, se o servidor não responder, oferece "Tentar novamente",
 * "Continuar offline" (dados locais) e "Voltar ao menu".
 */

const $id = (id) => document.getElementById(id);

let bound = false;
let choiceResolver = null;

function root() {
  return $id("loading-screen");
}

function settleChoice(value) {
  const resolve = choiceResolver;
  choiceResolver = null;
  if (resolve) resolve(value);
}

function bind() {
  if (bound) return;
  bound = true;
  $id("loading-retry")?.addEventListener("click", () => settleChoice("retry"));
  $id("loading-offline")?.addEventListener("click", () => settleChoice("offline"));
  $id("loading-cancel")?.addEventListener("click", () => settleChoice("cancel"));
  // Esc cancela apenas quando há uma escolha pendente (estado de erro).
  document.addEventListener("keydown", (event) => {
    if (event.key !== "Escape" || !choiceResolver) return;
    event.stopPropagation();
    settleChoice("cancel");
  });
}

/** Mostra a tela (ou atualiza título/status se já visível). */
export function showLoading({ title = "Preparando partida", status = "Conectando ao servidor…" } = {}) {
  bind();
  const node = root();
  if (!node) return;
  setLoadingError(null);
  const titleEl = $id("loading-title");
  const statusEl = $id("loading-status");
  if (titleEl) titleEl.textContent = title;
  if (statusEl) statusEl.textContent = status;
  node.hidden = false;
  document.body.classList.add("is-loading");
  requestAnimationFrame(() => node.classList.add("is-visible"));
}

/** Texto vivo do que está sendo carregado ("Carregando campeões…"). */
export function setLoadingStatus(text) {
  const statusEl = $id("loading-status");
  if (statusEl && text) statusEl.textContent = text;
}

/** Exibe (ou limpa, com null) o estado de erro com as ações de recuperação. */
export function setLoadingError(message) {
  const node = root();
  const box = $id("loading-error");
  const msg = $id("loading-error-msg");
  if (!node || !box) return;
  if (!message) {
    box.hidden = true;
    node.classList.remove("is-error");
    return;
  }
  if (msg) msg.textContent = message;
  box.hidden = false;
  node.classList.add("is-error");
  const statusEl = $id("loading-status");
  if (statusEl) statusEl.textContent = "Não foi possível carregar os dados.";
}

/**
 * Espera a escolha do usuário no estado de erro.
 * @returns {Promise<"retry"|"offline"|"cancel"|null>}
 */
export function waitForLoadingChoice() {
  return new Promise((resolve) => { choiceResolver = resolve; });
}

/** Some com a tela (encerra qualquer escolha pendente). */
export function hideLoading() {
  settleChoice(null);
  const node = root();
  if (!node) return;
  node.classList.remove("is-visible");
  document.body.classList.remove("is-loading");
  window.setTimeout(() => {
    if (!node.classList.contains("is-visible")) node.hidden = true;
  }, 220);
}

export function isLoading() {
  const node = root();
  return !!node && !node.hidden;
}
