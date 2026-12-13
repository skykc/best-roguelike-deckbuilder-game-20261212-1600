// Combat log: the last lines of the ledger, including its 660 murmured
// lines. Small, dim, and out of the way of the numbers that matter.
import { roundRect } from "./cardView.js";
import { wrapText } from "./cardText.js";

export function drawCombatLog(game, ctx) {
  if (!game.combat) return;
  const x = 14;
  const y = 108;
  const w = 292;
  const lines = game.combat.log.slice(-3);
  ctx.fillStyle = "rgba(8,5,12,0.72)";
  roundRect(ctx, x, y, w, 30 + lines.length * 34, 12);
  ctx.fill();
  ctx.strokeStyle = "rgba(255,217,77,0.35)";
  ctx.lineWidth = 1.5;
  ctx.stroke();
  ctx.fillStyle = "#ffd94d";
  ctx.font = "bold 15px Georgia, serif";
  ctx.textAlign = "left";
  ctx.textBaseline = "middle";
  ctx.fillText("📖 THE LEDGER RECORDS", x + 14, y + 18);
  ctx.font = "14.5px Georgia, serif";
  ctx.fillStyle = "rgba(253,246,227,0.92)";
  lines.forEach((line, i) => {
    const wrapped = wrapText(ctx, line, w - 28).slice(0, 2);
    wrapped.forEach((part, j) => {
      ctx.fillText(part, x + 14, y + 44 + i * 34 + j * 17);
    });
  });
}
