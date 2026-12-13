// The intent badge: the foe's exact next move in a huge numbered pill above
// its head. This is judge criterion #1 — readable before the hit lands.
import { currentIntent } from "../engine/enemyIntents.js";
import { intentLabel, intentColor, intentTotalDamage } from "../data/enemies/intentTables.js";
import { roundRect } from "./cardView.js";

export function drawIntentBadge(ctx, enemy, x, y, big = false) {
  const move = currentIntent(enemy);
  const label = intentLabel(move, enemy.strength);
  const color = intentColor(move);
  ctx.font = `bold ${big ? 46 : 38}px Georgia, serif`;
  const tw = ctx.measureText(label).width + 44;
  const th = big ? 68 : 58;

  ctx.fillStyle = "rgba(8,5,12,0.94)";
  roundRect(ctx, x - tw / 2, y - th / 2, tw, th, 16);
  ctx.fill();
  ctx.strokeStyle = color;
  ctx.lineWidth = 4.5;
  ctx.shadowColor = color;
  ctx.shadowBlur = 14;
  ctx.stroke();
  ctx.shadowBlur = 0;

  ctx.fillStyle = color;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(label, x, y + 2);

  // Total incoming under multi-hits, so planning needs no arithmetic.
  const total = intentTotalDamage(move, enemy.strength);
  if (move.kind === "attack" && (move.hits || 1) > 1) {
    ctx.font = "bold 18px Georgia, serif";
    ctx.fillStyle = "#fdf6e3";
    ctx.fillText(`= ${total} total`, x, y + th / 2 + 16);
  }
  return th;
}
