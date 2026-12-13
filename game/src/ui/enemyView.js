// Enemy presentation: figure, huge intent badge, name plate with exact HP
// bar and numbers, status chips. Clicking a foe targets it with the
// leftmost playable card; the hovered foe is ringed.
import { drawEnemy } from "../render/enemyFigure.js";
import { drawBoss } from "../render/bossFigure.js";
import { drawIntentBadge } from "./intentBadge.js";
import { drawStatusChips } from "./statusChips.js";
import { roundRect } from "./cardView.js";

export function enemyPositions(count, w) {
  if (count === 1) return [{ x: w * 0.72, y: 344 }];
  if (count === 2) return [{ x: w * 0.62, y: 356 }, { x: w * 0.86, y: 356 }];
  return [{ x: w * 0.56, y: 364 }, { x: w * 0.74, y: 350 }, { x: w * 0.92, y: 364 }];
}

export function drawEnemyView(game, ctx, enemy, index, pos, time) {
  if (enemy.hp <= 0) {
    // Fallen foe: a crossed-out name in the ledger.
    ctx.globalAlpha = 0.4;
    ctx.fillStyle = "#fdf6e3";
    ctx.font = "italic 20px Georgia, serif";
    ctx.textAlign = "center";
    ctx.fillText(`✝ ${enemy.name}`, pos.x, pos.y + 60);
    ctx.globalAlpha = 1;
    return;
  }
  const isBoss = Boolean(enemy.boss);
  const hovered = game.hoverAction === "target-enemy" && game.hoverData === index;
  if (hovered) {
    ctx.strokeStyle = "#ffd94d";
    ctx.lineWidth = 4;
    ctx.setLineDash([10, 8]);
    ctx.beginPath();
    ctx.ellipse(pos.x, pos.y + 20, isBoss ? 190 : 130, isBoss ? 210 : 170, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);
  }

  if (isBoss) drawBoss(ctx, enemy, pos.x, pos.y, time);
  else drawEnemy(ctx, enemy, pos.x, pos.y, enemy.elite ? 1.12 : 0.98, time);

  const intentY = pos.y - (isBoss ? 224 : 192);
  drawIntentBadge(ctx, enemy, pos.x, intentY, isBoss);

  // Name plate + HP bar
  const plateW = isBoss ? 420 : 300;
  const plateY = pos.y + (isBoss ? 142 : 122);
  ctx.fillStyle = "rgba(8,5,12,0.93)";
  roundRect(ctx, pos.x - plateW / 2, plateY, plateW, 66, 12);
  ctx.fill();
  ctx.strokeStyle = enemy.elite || isBoss ? "#ff3d7e" : "rgba(253,246,227,0.6)";
  ctx.lineWidth = 2.5;
  ctx.stroke();

  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillStyle = "#ffffff";
  ctx.font = `bold ${isBoss ? 27 : 22}px Georgia, serif`;
  const title = enemy.phase === 2 ? `${enemy.name} — PHASE 2` : enemy.name;
  ctx.fillText(title, pos.x, plateY + 20);

  const barW = plateW - 36;
  const frac = Math.max(0, enemy.hp / enemy.maxHp);
  ctx.fillStyle = "#3a0f14";
  roundRect(ctx, pos.x - barW / 2, plateY + 38, barW, 20, 6);
  ctx.fill();
  ctx.fillStyle = frac > 0.35 ? "#e23b3b" : "#ff7a2f";
  if (frac > 0) {
    roundRect(ctx, pos.x - barW / 2, plateY + 38, Math.max(14, barW * frac), 20, 6);
    ctx.fill();
  }
  ctx.fillStyle = "#ffffff";
  ctx.font = "bold 17px Georgia, serif";
  ctx.fillText(`${enemy.hp} / ${enemy.maxHp} HP`, pos.x, plateY + 49);

  drawStatusChips(ctx, enemy, pos.x, plateY - 38);
  game.hits.add(pos.x - 120, pos.y - 180, 240, 360, "target-enemy", index);
}
