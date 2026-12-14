/**
 * Dados autoritativos de uma partida, buscados no game-server.
 *
 * O client é apenas o menu: ao iniciar um treino ou a arena, tudo que a
 * gameplay precisa (config, campeões, treinos e power-ups) é baixado na hora,
 * garantindo que edições feitas no /admin valham na partida recém-iniciada.
 *
 * - `tolerant: true` (boot do menu): falhas em itens não críticos são
 *   registradas em `payload.errors` e os campos ficam `null` (fallback local).
 * - modo estrito (início de partida): falha em campeões/treinos lança erro e
 *   a tela de loading oferece retry / jogar offline.
 */
import { api, available } from "../api.js";

export async function fetchGameplayData({ onStatus, tolerant = false } = {}) {
  onStatus?.("Conectando ao servidor…");
  if (!(await available())) {
    throw new Error("game-server indisponível (fora do ar ou sem rede).");
  }

  const payload = {
    config: null,
    tuning: null,
    champions: null,
    trainings: null,
    powerups: null,
    errors: [],
  };

  onStatus?.("Carregando campeões…");
  try {
    payload.champions = await api.champions();
  } catch (err) {
    payload.errors.push(`campeões: ${err.message}`);
    if (!tolerant) throw new Error(`Falha ao carregar campeões: ${err.message}`);
  }

  onStatus?.("Carregando treinos…");
  try {
    payload.trainings = await api.trainings();
  } catch (err) {
    payload.errors.push(`treinos: ${err.message}`);
    if (!tolerant) throw new Error(`Falha ao carregar treinos: ${err.message}`);
  }

  // Não críticos: a partida pode usar a última config/power-ups conhecida.
  onStatus?.("Carregando configurações…");
  try {
    const remote = await api.config();
    payload.config = remote?.web ?? null;
    payload.tuning = remote?.tuning ?? null;
  } catch (err) {
    payload.errors.push(`config: ${err.message}`);
  }

  onStatus?.("Carregando power-ups…");
  try {
    payload.powerups = await api.powerups();
  } catch (err) {
    payload.errors.push(`power-ups: ${err.message}`);
  }

  if (payload.errors.length) {
    console.warn("[GameplayData] itens com falha (usando último conhecido):", payload.errors.join(" | "));
  }
  return payload;
}
