export class AttackSpeedNerfPowerup {
  static get id() { return "atk-speed-nerf"; }
  static get name() { return "Nerf Vel. Ataque"; }
  static get icon() { return "🏹↓"; }
  static get color() { return "#ff4d4d"; }
  static get duration() { return 5; }

  apply(player, { opponents = [] } = {}) {
    for (const target of opponents) {
      target.debuffAttackSpeed = 0.8;
      target.debuffAttackSpeedTimer = 5;
    }
    return { type: "atk-speed-nerf", duration: 5, targets: opponents.length };
  }
}
