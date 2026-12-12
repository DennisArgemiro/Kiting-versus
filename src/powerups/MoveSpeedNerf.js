export class MoveSpeedNerfPowerup {
  static get id() { return "mov-speed-nerf"; }
  static get name() { return "Nerf Vel. Mov."; }
  static get icon() { return "👟↓"; }
  static get color() { return "#4d4dff"; }
  static get duration() { return 5; }

  apply(player, { opponents = [] } = {}) {
    for (const target of opponents) {
      target.debuffMoveSpeed = 0.7;
      target.debuffMoveSpeedTimer = 5;
    }
    return { type: "mov-speed-nerf", duration: 5, targets: opponents.length };
  }
}
