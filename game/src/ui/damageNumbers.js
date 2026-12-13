// Floating damage numbers: they rise, fade, and land where the hit landed.
export class Floaters {
  constructor() {
    this.list = [];
  }

  add(x, y, text, color) {
    this.list.push({ x: x + (Math.random() * 36 - 18), y, text, color, age: 0, life: 1.15 });
  }

  update(dt) {
    for (const f of this.list) {
      f.age += dt;
      f.y -= 56 * dt;
    }
    this.list = this.list.filter((f) => f.age < f.life);
  }

  draw(ctx) {
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    for (const f of this.list) {
      const alpha = Math.max(0, 1 - f.age / f.life);
      ctx.globalAlpha = alpha;
      ctx.font = "bold 34px Georgia, serif";
      ctx.strokeStyle = "rgba(0,0,0,0.85)";
      ctx.lineWidth = 6;
      ctx.strokeText(f.text, f.x, f.y);
      ctx.fillStyle = f.color;
      ctx.fillText(f.text, f.x, f.y);
    }
    ctx.globalAlpha = 1;
  }
}
