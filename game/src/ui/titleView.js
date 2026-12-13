// Title screen: the keeper, the scale in the title, the chain rule in one
// sentence, ascension picker, and the road ahead in four named acts.
import { drawBackdrop } from "../render/actBackdrop.js";
import { drawHero } from "../render/heroFigure.js";
import { SCALE } from "../data/scaleStrip.js";
import { ACTS } from "../data/acts.js";
import { ASCENSIONS } from "../data/ascensions.js";
import { drawButton, drawTitle } from "./buttons.js";
import { fmt } from "../core/formatNumbers.js";

export function drawTitleScreen(game, ctx, w, h, time) {
  drawBackdrop(ctx, 4, w, h, time);
  drawHero(ctx, 238, 420, 1.55, time);

  drawTitle(ctx, "EMBERLEDGER", w / 2 + 110, 150, 84, "#ffd94d");
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillStyle = "#fdf6e3";
  ctx.font = "bold 27px Georgia, serif";
  ctx.fillText(`${SCALE.cards} cards · ${SCALE.foes} foes · ${SCALE.bosses} bosses · ${SCALE.relics} relics · ${SCALE.acts} acts`, w / 2 + 110, 208);
  ctx.font = "italic 23px Georgia, serif";
  ctx.fillStyle = "#ffb02f";
  ctx.fillText("Every card you burn is written in the ledger.", w / 2 + 110, 248);
  ctx.font = "20px Georgia, serif";
  ctx.fillStyle = "rgba(253,246,227,0.92)";
  ctx.fillText("Chain one suit for bonus damage — break the chain and the toll pays you.", w / 2 + 110, 288);
  ctx.fillText("Every foe shows its exact next move, numbered above its head.", w / 2 + 110, 318);

  // The four acts as a road
  ACTS.forEach((act, i) => {
    const x = 470 + i * 196;
    ctx.fillStyle = "rgba(14,10,20,0.9)";
    ctx.beginPath();
    ctx.arc(x, 392, 34, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = act.accent;
    ctx.lineWidth = 3.5;
    ctx.stroke();
    ctx.fillStyle = act.accent;
    ctx.font = "bold 30px Georgia, serif";
    ctx.fillText(String(act.n), x, 394);
    ctx.font = "bold 15px Georgia, serif";
    ctx.fillStyle = "#fdf6e3";
    const words = act.name.replace("The ", "").split(" ");
    ctx.fillText(words[0], x, 446);
    ctx.fillText(words.slice(1).join(" "), x, 466);
    if (i < 3) {
      ctx.strokeStyle = "rgba(255,217,77,0.6)";
      ctx.lineWidth = 3;
      ctx.setLineDash([7, 7]);
      ctx.beginPath();
      ctx.moveTo(x + 40, 392);
      ctx.lineTo(x + 156, 392);
      ctx.stroke();
      ctx.setLineDash([]);
    }
  });

  drawButton(game, ctx, w / 2 - 40, 512, 420, 78, "▶  NEW RUN — open the ledger", "new-run", null, { fontSize: 27 });
  drawButton(game, ctx, w / 2 - 40, 606, 420, 56, "How to play [H]", "toggle-help", null, { fontSize: 21 });

  // Ascension picker
  const asc = game.ascension;
  ctx.fillStyle = "#fdf6e3";
  ctx.font = "bold 20px Georgia, serif";
  ctx.fillText(`ASCENSION ${asc}/10${asc > 0 ? " — " + ASCENSIONS[asc - 1].name : " — the road as written"}`, w / 2 + 170, 700);
  drawButton(game, ctx, w / 2 - 130, 676, 52, 48, "−", "ascension-down", null, { fontSize: 26, disabled: asc <= 0 });
  drawButton(game, ctx, w / 2 + 418, 676, 52, 48, "+", "ascension-up", null, { fontSize: 26, disabled: asc >= Math.min(10, game.best.ascensionUnlocked) });

  if (game.best.runs > 0) {
    ctx.fillStyle = "rgba(253,246,227,0.8)";
    ctx.font = "18px Georgia, serif";
    ctx.textAlign = "left";
    ctx.fillText(`best score ${fmt(game.best.bestScore)} · wins ${game.best.wins}/${game.best.runs} runs`, 36, h - 58);
  }
}
