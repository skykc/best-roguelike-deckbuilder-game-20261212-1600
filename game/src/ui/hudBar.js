// Top HUD: HP bar with exact numbers, Block, gold, deck count, act/floor
// progress, live score, potions. Everything a judge needs in one glance.
import { fmt } from "../core/formatNumbers.js";
import { actInfo } from "../data/acts.js";
import { potionById } from "../data/potions.js";
import { liveScore } from "../engine/scoreRun.js";
import { currentFloorLabel } from "../engine/travelRules.js";
import { roundRect } from "./cardView.js";

export function drawHudBar(game, ctx, w) {
  const run = game.run;
  ctx.fillStyle = "rgba(8,5,12,0.94)";
  ctx.fillRect(0, 0, w, 60);
  ctx.strokeStyle = "#ffd94d";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(0, 60);
  ctx.lineTo(w, 60);
  ctx.stroke();
  ctx.textBaseline = "middle";

  // HP bar
  const hpW = 300;
  ctx.fillStyle = "#3a0f14";
  roundRect(ctx, 16, 12, hpW, 36, 9);
  ctx.fill();
  const frac = Math.max(0, run.hp / run.maxHp);
  ctx.fillStyle = frac > 0.35 ? "#e23b3b" : "#ff7a2f";
  if (frac > 0) {
    roundRect(ctx, 16, 12, Math.max(18, hpW * frac), 36, 9);
    ctx.fill();
  }
  ctx.strokeStyle = "#fdf6e3";
  ctx.lineWidth = 2;
  roundRect(ctx, 16, 12, hpW, 36, 9);
  ctx.stroke();
  ctx.fillStyle = "#ffffff";
  ctx.font = "bold 24px Georgia, serif";
  ctx.textAlign = "center";
  ctx.fillText(`❤ ${run.hp} / ${run.maxHp}`, 16 + hpW / 2, 31);

  // Block (combat only)
  let x = 332;
  if (game.combat) {
    ctx.textAlign = "left";
    ctx.fillStyle = "#6fc3ff";
    ctx.font = "bold 25px Georgia, serif";
    ctx.fillText(`🛡 ${game.combat.playerBlock}`, x, 31);
    x += 104;
  }

  // Gold + deck
  ctx.textAlign = "left";
  ctx.fillStyle = "#ffd94d";
  ctx.font = "bold 24px Georgia, serif";
  ctx.fillText(`🪙 ${fmt(run.gold)}`, x, 31);
  x += 128;
  ctx.fillStyle = "#fdf6e3";
  ctx.fillText(`🃏 DECK ${run.deck.length}`, x, 31);
  game.hits.add(x - 4, 6, 168, 48, "toggle-deck");
  x += 186;

  // Act / floor progress
  const info = actInfo(run.act);
  ctx.fillStyle = info.accent;
  ctx.font = "bold 19px Georgia, serif";
  ctx.fillText(currentFloorLabel(run), x, 21);
  ctx.fillStyle = "rgba(253,246,227,0.85)";
  ctx.font = "italic 16px Georgia, serif";
  ctx.fillText(info.name, x, 44);

  // Score, right side
  ctx.textAlign = "right";
  ctx.fillStyle = "#ffd94d";
  ctx.font = "bold 26px Georgia, serif";
  ctx.fillText(`SCORE ${fmt(liveScore(run))}`, w - 196, 31);

  // Potions
  run.potions.forEach((potionId, i) => {
    const px = w - 172 + i * 56;
    ctx.fillStyle = potionId ? "rgba(58,44,20,0.95)" : "rgba(30,26,38,0.8)";
    roundRect(ctx, px, 8, 48, 44, 10);
    ctx.fill();
    ctx.strokeStyle = potionId ? potionById(potionId).color : "rgba(253,246,227,0.3)";
    ctx.lineWidth = 2.5;
    ctx.stroke();
    ctx.font = "26px Georgia, serif";
    ctx.textAlign = "center";
    ctx.fillText(potionId ? potionById(potionId).icon : "·", px + 24, 31);
    if (potionId) game.hits.add(px, 8, 48, 44, "drink-potion", i);
  });
}
