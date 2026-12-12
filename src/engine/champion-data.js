/**
 * ChampionData - Formato unificado exportado pela Champion Engine.
 * Contém TUDO: hierarquia do modelo, materiais, animações, metadados de gameplay.
 * O jogo (skillgap-web) apenas consome e reproduz - sem geração procedural.
 */

import * as THREE from "../../vendor/three.module.js";

/**
 * Esquema de dados de um campeão exportado da Engine.
 * 
 * @typedef {Object} ChampionData
 * @property {string} alias - Identificador único (ex: "Ahri", "Jinx")
 * @property {string} name - Nome exibido
 * @property {string} title - Título/subtitle
 * @property {string} icon - Caminho do ícone
 * @property {Object} stats - Stats de gameplay (health, attackDamage, attackRange, etc)
 * @property {Object[]} spells - Habilidades (Q, W, E, R, P)
 * @property {ModelData} model - Hierarquia completa do modelo 3D
 * @property {AnimationsData} animations - Keyframes por estado (idle, walk, attack, death, spell1-4)
 * @property {Object} metadata - Info da Engine (version, author, createdAt, etc)
 */

/**
 * Dados do modelo 3D (hierarquia serializada).
 * @typedef {Object} ModelData
 * @property {Object} root - Objeto raiz serializado (Three.js JSON format)
 * @property {string[]} partNames - Nomes das partes animáveis na ordem: ["body", "torso", "head", "armL", "armR", "legL", "legR", "weapon"]
 * @property {Object} bounds - { height, radius } para colisão/câmera
 * @property {Object} materials - Paleta de cores usada { primary, secondary, accent, skin, cloth, trim, dark, metal }
 */

/**
 * Animações por estado.
 * @typedef {Object} AnimationsData
 * @property {AnimationClip} idle - Loop
 * @property {AnimationClip} walk - Loop
 * @property {AnimationClip} attack - One-shot
 * @property {AnimationClip} death - One-shot
 * @property {AnimationClip} [spell1] - One-shot (Q)
 * @property {AnimationClip} [spell2] - One-shot (W)
 * @property {AnimationClip} [spell3] - One-shot (E)
 * @property {AnimationClip} [spell4] - One-shot (R)
 */

/**
 * Clip de animação (keyframes por parte).
 * @typedef {Object} AnimationClip
 * @property {number} duration - Duração em segundos
 * @property {boolean} loop - Se repete
 * @property {Object.<string, Object.<number, Keyframe>>} keys - Por parte: { "armR": { 0.0: {...}, 0.3: {...} } }
 */

/**
 * Keyframe individual.
 * @typedef {Object} Keyframe
 * @property {number[]} position - [x, y, z] relativo ao parent
 * @property {number[]} rotation - [x, y, z] Euler angles (radianos)
 * @property {number[]} scale - [x, y, z]
 */

// ─────────────────────────────────────────────────────────────────────────────
// MATERIAL FACTORY - Recria materiais a partir de dados serializados
// ─────────────────────────────────────────────────────────────────────────────

const materialCache = new Map();

function createMaterial(matData) {
  if (!matData) return new THREE.MeshLambertMaterial({ color: 0x888888 });
  
  const key = JSON.stringify(matData);
  if (materialCache.has(key)) return materialCache.get(key);

  let material;
  const color = matData.color ? new THREE.Color(matData.color) : new THREE.Color(0x888888);
  
  switch (matData.type) {
    case "MeshStandardMaterial":
      material = new THREE.MeshStandardMaterial({
        color,
        emissive: matData.emissive ? new THREE.Color(matData.emissive) : new THREE.Color(0x000000),
        emissiveIntensity: matData.emissiveIntensity || 0,
        metalness: matData.metalness || 0,
        roughness: matData.roughness || 1,
        transparent: matData.transparent || false,
        opacity: matData.opacity || 1,
      });
      break;
    case "MeshLambertMaterial":
      material = new THREE.MeshLambertMaterial({ color });
      break;
    case "MeshBasicMaterial":
      material = new THREE.MeshBasicMaterial({ 
        color,
        transparent: matData.transparent || false,
        opacity: matData.opacity || 1,
      });
      break;
    default:
      material = new THREE.MeshLambertMaterial({ color });
  }

  materialCache.set(key, material);
  return material;
}

// ─────────────────────────────────────────────────────────────────────────────
// GEOMETRY FACTORY - Recria geometrias a partir de dados serializados
// ─────────────────────────────────────────────────────────────────────────────

const geometryCache = new Map();

function createGeometry(geoData) {
  if (!geoData || !geoData.type) return new THREE.BoxGeometry(1, 1, 1);
  
  const key = geoData.type + JSON.stringify(geoData.parameters || {});
  if (geometryCache.has(key)) return geometryCache.get(key).clone();

  let geometry;
  const params = geoData.parameters || {};

  switch (geoData.type) {
    case "BoxGeometry":
      geometry = new THREE.BoxGeometry(params.width || 1, params.height || 1, params.depth || 1);
      break;
    case "CylinderGeometry":
      geometry = new THREE.CylinderGeometry(
        params.radiusTop || 1, params.radiusBottom || 1, params.height || 1,
        params.radialSegments || 8, params.heightSegments || 1, params.openEnded || false
      );
      break;
    case "SphereGeometry":
      geometry = new THREE.SphereGeometry(params.radius || 1, params.widthSegments || 8, params.heightSegments || 6);
      break;
    case "CircleGeometry":
      geometry = new THREE.CircleGeometry(params.radius || 1, params.segments || 8);
      break;
    case "PlaneGeometry":
      geometry = new THREE.PlaneGeometry(params.width || 1, params.height || 1);
      break;
    case "TorusGeometry":
      geometry = new THREE.TorusGeometry(
        params.radius || 1, params.tube || 0.4, params.radialSegments || 8, params.tubularSegments || 6, params.arc || Math.PI * 2
      );
      break;
    case "OctahedronGeometry":
      geometry = new THREE.OctahedronGeometry(params.radius || 1, params.detail || 0);
      break;
    case "IcosahedronGeometry":
      geometry = new THREE.IcosahedronGeometry(params.radius || 1, params.detail || 0);
      break;
    case "CapsuleGeometry":
      geometry = new THREE.CapsuleGeometry(params.radius || 1, params.length || 1, params.capSegments || 4, params.radialSegments || 8);
      break;
    case "RingGeometry":
      geometry = new THREE.RingGeometry(params.innerRadius || 0.5, params.outerRadius || 1, params.thetaSegments || 8);
      break;
    case "TorusKnotGeometry":
      geometry = new THREE.TorusKnotGeometry(params.radius || 1, params.tube || 0.4, params.tubularSegments || 64, params.radialSegments || 8);
      break;
    default:
      geometry = new THREE.BoxGeometry(1, 1, 1);
  }

  geometryCache.set(key, geometry);
  return geometry.clone();
}

// ─────────────────────────────────────────────────────────────────────────────
// MODEL BUILDER FROM EXPORTED DATA - Reconstrói hierarquia completa
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Reconstrói o modelo 3D completo a partir de ModelData exportado.
 * @param {ModelData} modelData 
 * @returns {{ root: THREE.Group, parts: Object.<string, THREE.Group> }}
 */
export function buildModelFromData(modelData) {
  if (!modelData || !modelData.root) {
    console.warn("[ChampionData] modelData inválido, retornando modelo vazio");
    return { root: new THREE.Group(), parts: {} };
  }

  function buildObject(objData) {
    if (!objData) return null;

    let object;
    if (objData.geometry) {
      const geometry = createGeometry(objData.geometry);
      const material = createMaterial(objData.material);
      object = new THREE.Mesh(geometry, material);
    } else {
      object = new THREE.Group();
    }

    object.name = objData.name || "";
    object.position.set(...(objData.position || [0, 0, 0]));
    object.rotation.set(...(objData.rotation || [0, 0, 0]));
    object.scale.set(...(objData.scale || [1, 1, 1]));
    object.visible = objData.visible !== false;

    if (objData.children && objData.children.length > 0) {
      for (const childData of objData.children) {
        const child = buildObject(childData);
        if (child) object.add(child);
      }
    }

    object.traverse((node) => {
      if (node.isMesh) {
        node.castShadow = true;
        node.receiveShadow = false;
      }
    });

    return object;
  }

  const root = buildObject(modelData.root);
  
  // Encontrar todas as partes nomeadas na hierarquia
  const parts = {};
  const partNames = modelData.partNames || ["body", "torso", "head", "armL", "armR", "legL", "legR", "weapon"];
  
  function findParts(obj) {
    if (!obj) return;
    if (partNames.includes(obj.name)) {
      parts[obj.name] = obj;
    }
    if (obj.children) {
      for (const child of obj.children) {
        findParts(child);
      }
    }
  }
  
  findParts(root);
  
  // Arma: garantir que é filha da mão direita CONVERTENDO o transform.
  // Na Engine a arma é filha do root em absoluto (ex: [30,90,0]); no jogo
  // ela é filha do armR em local. Reparentar sem converter deixa a arma
  // flutuando acima da cabeça. Calculamos o local = absoluto − mãoAbsoluto.
  if (parts.weapon && parts.armR) {
    if (parts.weapon.parent && parts.weapon.parent !== parts.armR) {
      const weaponWorld = new THREE.Vector3();
      parts.weapon.getWorldPosition(weaponWorld);
      const armWorld = new THREE.Vector3();
      parts.armR.getWorldPosition(armWorld);
      parts.weapon.parent.remove(parts.weapon);
      parts.armR.add(parts.weapon);
      const local = weaponWorld.sub(armWorld);
      parts.weapon.position.set(local.x, local.y, local.z);
    }
  }
  
  // Garantir que 'body' exista (aponta para torso ou root)
  if (!parts.body && parts.torso) parts.body = parts.torso;
  if (!parts.body) parts.body = root;
  
  return { root, parts };
}

// ─────────────────────────────────────────────────────────────────────────────
// ANIMATION PLAYER - Reproduz keyframes exportados
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Estado interno de animação por modelo.
 * @typedef {Object} AnimState
 * @property {number} time - Tempo acumulado no clip atual
 * @property {string} currentClip - Nome do clip tocando
 * @property {Object} basePose - Pose base de cada parte (position, rotation, scale)
 */

const animStates = new WeakMap();

/**
 * Inicializa estado de animação para um modelo.
 */
function getAnimState(model) {
  if (!animStates.has(model)) {
    const { parts } = model;
    const basePose = {};
    for (const [name, part] of Object.entries(parts)) {
      if (part) {
        basePose[name] = {
          position: part.position.clone(),
          rotation: part.rotation.clone(),
          scale: part.scale.clone(),
        };
      }
    }
    animStates.set(model, {
      time: 0,
      currentClip: null,
      basePose,
    });
  }
  return animStates.get(model);
}

/**
 * Toca uma animação no modelo.
 * @param {Object} model - { root, parts }
 * @param {AnimationClip} clip - Clip de animação
 * @param {number} dt - Delta time
 * @param {boolean} loop - Sobrescreve clip.loop se fornecido
 */
export function playAnimation(model, clip, dt, loop = null) {
  const state = getAnimState(model);
  const { parts } = model;
  const basePose = state.basePose; // pose base capturada no build (NÃO de model)
  const shouldLoop = loop !== null ? loop : clip.loop;
  
  // Reset se mudou de clip
  if (state.currentClip !== clip) {
    state.time = 0;
    state.currentClip = clip;
  }
  
  state.time += dt;
  const duration = clip.duration;
  
  // Handle loop / end
  if (state.time > duration) {
    if (shouldLoop) {
      state.time = state.time % duration;
    } else {
      state.time = duration;
    }
  }
  
  const t = duration > 0 ? Math.min(state.time, duration) / duration : 0;
  
  // Interpolar keyframes para cada parte COMO DESLOCAMENTO da pose base.
  // Os clips (ex: Ahri) gravam offsets: position [0,0,0] = sem mover da base,
  // walk armL rotation [-0.8,0,-0.1] = balançar a partir da base. Tratar como
  // absoluto zerava o offset de pernas/braços/cabeça e deslocava tudo.
  for (const [partName, partKeys] of Object.entries(clip.keys || {})) {
    const mesh = parts[partName];
    const base = basePose?.[partName];
    if (!mesh || !base) continue;

    const keyTimes = Object.keys(partKeys).map(parseFloat).sort((a,b) => a-b);
    if (keyTimes.length === 0) continue;

    // Encontrar keyframes adjacentes
    let prevTime = keyTimes[0];
    let nextTime = keyTimes[keyTimes.length - 1];

    for (let i = 0; i < keyTimes.length - 1; i++) {
      if (keyTimes[i] <= state.time && keyTimes[i+1] > state.time) {
        prevTime = keyTimes[i];
        nextTime = keyTimes[i+1];
        break;
      }
    }

    // Os clips usam chaves "0.00", "0.50"... Buscar por número puro (0) nunca
    // acha "0.00" — por isso nenhum clip aplicava e "não tinha animação".
    const k1 = partKeys[prevTime.toFixed(2)] ?? partKeys[prevTime] ?? partKeys[String(prevTime)];
    const k2 = partKeys[nextTime.toFixed(2)] ?? partKeys[nextTime] ?? partKeys[String(nextTime)];
    if (!k1 || !k2) continue;

    const localT = (nextTime > prevTime) ? (state.time - prevTime) / (nextTime - prevTime) : 0;
    const easedT = THREE.MathUtils.smootherstep(localT, 0, 1);

    // Posição = base + deslocamento interpolado.
    // O root é posicionado pela cena (x/z da unidade + facing): nunca deixar
    // o clip prender o modelo no spawn — só o Y (bob) é do clip.
    const dPos = new THREE.Vector3().lerpVectors(
      new THREE.Vector3(...(k1.position || [0,0,0])),
      new THREE.Vector3(...(k2.position || [0,0,0])),
      easedT
    );
    if (mesh === model.root) {
      mesh.position.y = base.position.y + dPos.y;
    } else {
      mesh.position.copy(base.position).add(dPos);
    }

    // Rotação = base × deslocamento (preserva rotação-base da arma: gun = -PI/2)
    const qBase = new THREE.Quaternion().setFromEuler(base.rotation);
    const q1 = new THREE.Quaternion().setFromEuler(new THREE.Euler(...(k1.rotation || [0,0,0])));
    const q2 = new THREE.Quaternion().setFromEuler(new THREE.Euler(...(k2.rotation || [0,0,0])));
    const qDelta = new THREE.Quaternion().slerpQuaternions(q1, q2, easedT);
    mesh.quaternion.copy(qBase).multiply(qDelta);

    // Escala = base × escala interpolada
    const sLerp = new THREE.Vector3().lerpVectors(
      new THREE.Vector3(...(k1.scale || [1,1,1])),
      new THREE.Vector3(...(k2.scale || [1,1,1])),
      easedT
    );
    mesh.scale.set(base.scale.x * sLerp.x, base.scale.y * sLerp.y, base.scale.z * sLerp.z);
  }
  
  return state.time >= duration && !shouldLoop; // retorna true se terminou (one-shot)
}

/**
 * Reseta para pose base (para transições suaves).
 */
export function resetToBasePose(model) {
  const state = animStates.get(model);
  if (!state) return;
  const { parts } = model;
  const basePose = state.basePose;
  for (const [name, pose] of Object.entries(basePose)) {
    const mesh = parts[name];
    if (mesh) {
      mesh.position.copy(pose.position);
      mesh.rotation.set(...pose.rotation.toArray()); // Euler
      mesh.scale.copy(pose.scale);
    }
  }
  state.time = 0;
  state.currentClip = null;
}

// ─────────────────────────────────────────────────────────────────────────────
// ANIMATION CONTROLLER - Máquina de estados de animação
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Controla qual animação tocar baseado no estado da unidade.
 * Substitui a lógica procedural antiga.
 */
export class AnimationController {
  constructor(model, animations) {
    this.model = model;
    this.animations = animations || {};
    this.currentState = "idle";
    this.previousState = null;
    this.transitionTime = 0;
    this.transitionDuration = 0.15; // crossfade
  }

  /**
   * Atualiza a animação baseado no estado da unidade.
   * @param {Object} unit - Estado da unidade (moving, casting, attackCast, alive, spellCasting, etc)
   * @param {number} dt - Delta time
   * @param {number} now - Tempo atual
   */
  update(unit, dt, now) {
    // Determinar estado desejado
    let desiredState = "idle";
    
    if (!unit.alive) {
      desiredState = "death";
    } else if (unit.spellCasting) {
      // Mapear slot de spell para animação
      const spellMap = { Q: "spell1", W: "spell2", E: "spell3", R: "spell4" };
      desiredState = spellMap[unit.spellCasting] || "attack";
    } else if (unit.casting > 0 && unit.attackCast > 0) {
      desiredState = "attack";
    } else if ((unit.moving || 0) > 0.1) {
      desiredState = "walk";
    }
    
    // Transição de estado
    if (desiredState !== this.currentState) {
      this.previousState = this.currentState;
      this.currentState = desiredState;
      this.transitionTime = 0;
    }
    
    const clip = this.animations[this.currentState];
    const prevClip = this.animations[this.previousState];
    
    if (!clip) {
      // Fallback: idle se não tem animação para o estado
      if (this.animations.idle) {
        playAnimation(this.model, this.animations.idle, dt, true);
      }
      return;
    }
    
    const isOneShot = !clip.loop;
    const finished = playAnimation(this.model, clip, dt, clip.loop);
    
    // Auto-transition para one-shots (attack, death, spells)
    if (isOneShot && finished) {
      if (this.currentState === "death") {
        // Ficar na última pose da morte
        return;
      }
      // Voltar para idle/walk baseado no movimento
      this.currentState = (unit.moving || 0) > 0.1 ? "walk" : "idle";
      this.transitionTime = 0;
    }
  }

  /** Força um estado específico (para spells, etc) */
  forceState(stateName, duration = null) {
    if (this.animations[stateName]) {
      this.previousState = this.currentState;
      this.currentState = stateName;
      this.transitionTime = 0;
    }
  }
}

// ─────────────────────────────────────────────────────────────────────────────
// CHAMPION DATA VALIDATION
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Valida se um ChampionData tem todos os campos obrigatórios.
 * @param {ChampionData} data 
 * @returns {Object} { valid: boolean, errors: string[] }
 */
export function validateChampionData(data) {
  const errors = [];
  
  if (!data) return { valid: false, errors: ["Data is null/undefined"] };
  if (!data.alias) errors.push("Missing alias");
  if (!data.name) errors.push("Missing name");
  if (!data.model) errors.push("Missing model");
  if (!data.animations) errors.push("Missing animations");
  if (!data.stats) errors.push("Missing stats");
  if (!data.spells) errors.push("Missing spells");
  
  if (data.model) {
    if (!data.model.root) errors.push("Missing model.root");
    if (!data.model.partNames) errors.push("Missing model.partNames");
    if (!data.model.bounds) errors.push("Missing model.bounds");
  }
  
  if (data.animations) {
    const requiredAnims = ["idle", "walk", "attack", "death"];
    for (const anim of requiredAnims) {
      if (!data.animations[anim]) errors.push(`Missing animation: ${anim}`);
    }
  }
  
  return { valid: errors.length === 0, errors };
}

export { createMaterial, createGeometry };