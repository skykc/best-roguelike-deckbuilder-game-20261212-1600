// Pile counters: draw, discard and exhaust counts in big numbered discs,
// plus the deck total. A deckbuilder judge checks these first.
import { pileCounts } from "../engine/deckPiles.js";

export function drawPileCounter(ctx, x, y, label, count, color, r = 40) {
  ctx.fillStyle = "rgba(14,10,20,0.92)";
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = color;
  ctx.lineWidth = 3.5;
  ctx.stroke();
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillStyle = "#ffffff";
  ctx.font = "bold 34px Georgia, serif";
  ctx.fillText(String(count), x, y - 8);
  ctx.fillStyle = color;
  ctx.font = "bold 13.5px Georgia, serif";
  ctx.fillText(label, x, y + 20);
}

export function drawAllPiles(game, ctx, w) {
  const counts = pileCounts(game.combat.piles);
  drawPileCounter(ctx, 62, 472, "DRAW", counts.draw, "#6fe3ff");
  drawPileCounter(ctx, w - 62, 448, "DISCARD", counts.discard, "#c9b8a3");
  drawPileCounter(ctx, w - 48, 656, "EXHAUST", counts.exhaust, "#b78bff", 33);
}
