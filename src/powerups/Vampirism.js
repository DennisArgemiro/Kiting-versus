export class VampirismPowerup {
  static get id() { return "vamp"; }
  static get name() { return "Vampirismo"; }
  static get icon() { return "⚔️🩸"; }
  static get color() { return "#d84dff"; }
  static get duration() { return 8; }

  apply(player) {
    player.buffVamp = 0.2;
    player.buffVampTimer = 8;
    return { type: "vamp", duration: 8, lifesteal: 0.2 };
  }
}
