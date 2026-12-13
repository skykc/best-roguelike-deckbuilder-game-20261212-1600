// Hero presentation in combat: figure, name plate, HP and status chips.
import { drawHero } from "../render/heroFigure.js";
import { drawStatusChips } from "./statusChips.js";
import { HERO } from "../data/hero.js";
import { roundRect } from "./cardView.js";

export const HERO_POS = { x: 254, y: 356 };

export function drawHeroView(game, ctx, time) {
  drawHero(ctx, HERO_POS.x, HERO_POS.y, 1.18, time, game.heroFlash > 0 ? 1 : 0);

  // Name plate
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.font = "bold 24px Georgia, serif";
  const label = `${HERO.name} · ❤ ${game.run.hp}/${game.run.maxHp}`;
  const tw = ctx.measureText(label).width + 36;
  ctx.fillStyle = "rgba(8,5,12,0.92)";
  roundRect(ctx, HERO_POS.x - tw / 2, HERO_POS.y + 138, tw, 42, 11);
  ctx.fill();
  ctx.strokeStyle = "#ff7a2f";
  ctx.lineWidth = 2.5;
  ctx.stroke();
  ctx.fillStyle = "#fdf6e3";
  ctx.fillText(label, HERO_POS.x, HERO_POS.y + 160);

  const combatant = {
    status: game.combat.playerStatus,
    strength: game.combat.powers.strength,
    block: game.combat.playerBlock,
  };
  drawStatusChips(ctx, combatant, HERO_POS.x, HERO_POS.y + 100);
}
