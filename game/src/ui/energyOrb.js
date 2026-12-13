// The energy counter: a huge orb, remaining over total, impossible to miss.
// Beside it the Toll purse with its spend button and exact price.
import { TOLL_SPEND_COST } from "../engine/chainCombo.js";
import { roundRect } from "./cardView.js";

export function drawEnergyOrb(game, ctx, x, y) {
  const combat = game.combat;
  const r = 52;
  const grad = ctx.createRadialGradient(x - 14, y - 16, 8, x, y, r);
  grad.addColorStop(0, "#fff3b0");
  grad.addColorStop(0.55, "#ffb02f");
  grad.addColorStop(1, "#b85c08");
  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = "#fdf6e3";
  ctx.lineWidth = 4;
  ctx.stroke();
  ctx.fillStyle = "#241207";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.font = "bold 40px Georgia, serif";
  ctx.fillText(`${combat.energy}/${combat.maxEnergy}`, x, y - 8);
  ctx.font = "bold 15px Georgia, serif";
  ctx.fillText("ENERGY ⚡", x, y + 26);
}

export function drawTollPurse(game, ctx, x, y) {
  const combat = game.combat;
  const canSpend = combat.toll >= TOLL_SPEND_COST;
  const w = 238;
  const h = 56;
  ctx.fillStyle = canSpend ? "rgba(122,92,8,0.96)" : "rgba(24,18,34,0.92)";
  roundRect(ctx, x, y, w, h, 12);
  ctx.fill();
  ctx.strokeStyle = "#ffd94d";
  ctx.lineWidth = canSpend ? 4 : 2.5;
  ctx.stroke();
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillStyle = "#ffd94d";
  ctx.font = "bold 23px Georgia, serif";
  ctx.fillText(`✚ TOLL ${combat.toll}`, x + w / 2, y + 18);
  ctx.fillStyle = "#fdf6e3";
  ctx.font = "bold 15px Georgia, serif";
  ctx.fillText(`spend ${TOLL_SPEND_COST} → +1 ⚡ draw 1  [T]`, x + w / 2, y + 41);
  game.hits.add(x, y, w, h, "spend-toll");
}
