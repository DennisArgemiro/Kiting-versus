/**
 * Índice do módulo champions.
 * Exporta o registro central + factory para dados exportados da Engine.
 */

export { championRegistry } from "./ChampionRegistry.js";
export { createChampion, createChampionBatch, preloadChampion, preloadChampions, clearModelCache, getCacheInfo, migrateLegacyData } from "../engine/champion-factory.js";
export { buildModelFromData, AnimationController, playAnimation, validateChampionData } from "../engine/champion-data.js";

/**
 * Carrega um campeão a partir de arquivo JSON exportado pela Champion Engine.
 * @param {string} path - Caminho para o arquivo .engine.json
 * @returns {Promise<ChampionData>} Dados do campeão validados
 */
export async function loadChampionFromEngine(path) {
  const response = await fetch(path);
  if (!response.ok) {
    throw new Error(`Failed to load champion from ${path}: ${response.statusText}`);
  }
  const data = await response.json();
  
  // Validar formato
  const { validateChampionData } = await import("../engine/champion-data.js");
  const validation = validateChampionData(data);
  if (!validation.valid) {
    throw new Error(`Invalid champion data from ${path}: ${validation.errors.join(", ")}`);
  }
  
  return data;
}

/**
 * Carrega múltiplos campeões de uma pasta de exports.
 * @param {string[]} paths - Array de caminhos para arquivos .engine.json
 * @returns {Promise<ChampionData[]>} Array de dados de campeões válidos
 */
export async function loadChampionsFromEngine(paths) {
  const champions = [];
  for (const path of paths) {
    try {
      const data = await loadChampionFromEngine(path);
      champions.push(data);
    } catch (err) {
      console.warn(`Failed to load champion from ${path}:`, err);
    }
  }
  return champions;
}

/**
 * Registra um campeão exportado no registry e pré-carrega seu modelo.
 * @param {ChampionData} championData - Dados exportados da Engine
 * @returns {ChampionData} Os dados registrados
 */
export function registerEngineChampion(championData) {
  championRegistry.register(championData);
  preloadChampion(championData);
  return championData;
}

/**
 * Registra múltiplos campeões exportados.
 * @param {ChampionData[]} championsData 
 */
export function registerEngineChampions(championsData) {
  for (const data of championsData) {
    registerEngineChampion(data);
  }
}