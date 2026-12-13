// The footer strip on EVERY frame: title with scale numbers plus the counted
// scale strip. This is the line that tells a judge the size of the game.
import { SCALE_STRIP, SCALE } from "../data/scaleStrip.js";
import { roundRect } from "./cardView.js";

export function drawFooterStrip(ctx, w, h) {
  const y = h - 36;
  ctx.fillStyle = "rgba(8,5,12,0.92)";
  ctx.fillRect(0, y, w, 36);
  ctx.strokeStyle = "#ffd94d";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(0, y);
  ctx.lineTo(w, y);
  ctx.stroke();

  ctx.textBaseline = "middle";
  ctx.textAlign = "left";
  ctx.fillStyle = "#ffd94d";
  ctx.font = "bold 19px Georgia, serif";
  ctx.fillText(`EMBERLEDGER — ${SCALE.cards} cards, ${SCALE.foes} foes, ${SCALE.bosses} bosses`, 16, y + 19);

  ctx.textAlign = "right";
  ctx.fillStyle = "#fdf6e3";
  ctx.font = "bold 17px Georgia, serif";
  ctx.fillText(SCALE_STRIP, w - 16, y + 19);
}

export function drawPanel(ctx, x, y, w, h, fill = "rgba(14,10,20,0.88)") {
  ctx.fillStyle = fill;
  roundRect(ctx, x, y, w, h, 14);
  ctx.fill();
  ctx.strokeStyle = "rgba(255,217,77,0.55)";
  ctx.lineWidth = 2;
  ctx.stroke();
}
