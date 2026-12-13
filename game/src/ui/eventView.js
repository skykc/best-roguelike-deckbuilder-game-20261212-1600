// Event screen: a named mystery, two priced choices, no hidden third door.
import { drawBackdrop } from "../render/actBackdrop.js";
import { drawButton, drawTitle } from "./buttons.js";
import { drawPanel } from "./footerStrip.js";
import { wrapText } from "./cardText.js";

export function drawEvent(game, ctx, w, h, time) {
  drawBackdrop(ctx, game.run.act, w, h, time);
  const event = game.event;
  drawPanel(ctx, w / 2 - 460, 150, 920, 430);
  ctx.font = "76px Georgia, serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText("?", w / 2, 222);
  drawTitle(ctx, event.name.toUpperCase(), w / 2, 292, 40, "#b78bff");

  ctx.fillStyle = "#fdf6e3";
  ctx.font = "italic 24px Georgia, serif";
  wrapText(ctx, event.text, 800).forEach((line, i) => {
    ctx.fillText(line, w / 2, 348 + i * 34);
  });

  if (!game.eventResult) {
    drawButton(game, ctx, w / 2 - 420, 452, 840, 62, `1 · ${event.a.label}`, "event-choice", "a", { fontSize: 22 });
    drawButton(game, ctx, w / 2 - 420, 528, 840, 62, `2 · ${event.b.label}`, "event-choice", "b", { fontSize: 22 });
  } else {
    ctx.fillStyle = "#9be15d";
    ctx.font = "bold 25px Georgia, serif";
    ctx.fillText(game.eventResult, w / 2, 478);
    drawButton(game, ctx, w / 2 - 170, 520, 340, 60, "Walk on →", "leave-room", null, { fontSize: 24 });
  }
}
