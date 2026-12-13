// Boss presentation: a halo ring, phase-two ledger pages orbiting, and the
// name plate treatment that tells the contact sheet "this is the finale".
import { drawEnemy } from "./enemyFigure.js";

export function drawBoss(ctx, enemy, x, y, time = 0) {
  const scale = enemy.id === "boss-first-keeper" ? 1.34 : 1.22;
  // Halo
  ctx.save();
  ctx.translate(x, y - 138 * scale);
  ctx.strokeStyle = enemy.phase === 2 ? "#ff3d7e" : "#ffd94d";
  ctx.lineWidth = 5;
  ctx.shadowColor = ctx.strokeStyle;
  ctx.shadowBlur = 18;
  ctx.beginPath();
  ctx.ellipse(0, 0, 74 * scale, 20 * scale, 0, 0, Math.PI * 2);
  ctx.stroke();
  ctx.restore();

  drawEnemy(ctx, enemy, x, y, scale, time);

  if (enemy.phase === 2) {
    // Orbiting ledger pages
    for (let i = 0; i < 7; i++) {
      const angle = time * 0.9 + (i / 7) * Math.PI * 2;
      const px = x + Math.cos(angle) * 190;
      const py = y - 40 + Math.sin(angle) * 120;
      ctx.save();
      ctx.translate(px, py);
      ctx.rotate(angle + Math.PI / 2);
      ctx.fillStyle = "#f2e6c9";
      ctx.fillRect(-17, -24, 34, 48);
      ctx.strokeStyle = "#8a6d3b";
      ctx.lineWidth = 2;
      ctx.strokeRect(-17, -24, 34, 48);
      ctx.beginPath();
      for (let l = 0; l < 4; l++) {
        ctx.moveTo(-11, -14 + l * 10);
        ctx.lineTo(11, -14 + l * 10);
      }
      ctx.stroke();
      ctx.restore();
    }
  }
}
