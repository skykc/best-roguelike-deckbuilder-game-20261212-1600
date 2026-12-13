// Run summary, win or lose: final score with its printed formula, every
// statistic counted, and the deck + relic collection laid out in full.
import { drawBackdrop } from "../render/actBackdrop.js";
import { drawHero } from "../render/heroFigure.js";
import { cardById } from "../data/cards/allCards.js";
import { relicById } from "../data/relics/allRelics.js";
import { SCALE } from "../data/scaleStrip.js";
import { SCORE_FORMULA_TEXT } from "../data/scoreFormula.js";
import { liveScore, scoreStats } from "../engine/scoreRun.js";
import { runProgressPct } from "./progressRail.js";
import { drawButton, drawTitle } from "./buttons.js";
import { drawPanel } from "./footerStrip.js";
import { drawCard, CARD_W, CARD_H } from "./cardView.js";
import { fmt } from "../core/formatNumbers.js";

export function drawVictory(game, ctx, w, h, time) {
  drawBackdrop(ctx, game.run.act, w, h, time);
  const run = game.run;
  const won = run.won;
  drawHero(ctx, 170, 400, 1.35, time);
  drawTitle(ctx, won ? "♛ THE LEDGER CLOSES — YOU WIN" : "✝ THE LEDGER CLOSES ON YOU",
    w / 2 + 90, 128, 42, won ? "#ffd94d" : "#ff5a4d");
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillStyle = "#fdf6e3";
  ctx.font = "italic 21px Georgia, serif";
  ctx.fillText(won
    ? "The First Keeper bows. Every card you burned is written — and paid."
    : `The run ends in Act ${run.act}, ${runProgressPct(run)}% of the road walked. The toll was collected.`,
    w / 2 + 90, 172);

  const stats = scoreStats(run);
  drawPanel(ctx, 330, 204, 560, 252);
  ctx.fillStyle = "#ffd94d";
  ctx.font = "bold 52px Georgia, serif";
  ctx.fillText(`SCORE ${fmt(liveScore(run))}`, 610, 248);
  ctx.font = "bold 14.5px Georgia, serif";
  ctx.fillStyle = "#ffb02f";
  ctx.fillText(SCORE_FORMULA_TEXT, 610, 288);

  const rows = [
    [`Floors climbed ${stats.floors}/40`, `Foes felled ${stats.kills}`],
    [`Elites ${stats.elites} · Bosses ${stats.bosses}/8`, `Best chain ×${stats.bestChain}`],
    [`Gold kept ${fmt(stats.gold)}`, `HP left ${stats.hp}/${run.maxHp}`],
    [`Cards played ${run.stats.cardsPlayed}`, `✚ TOLL PAID ${stats.tollPaid}`],
  ];
  ctx.font = "bold 21px Georgia, serif";
  ctx.fillStyle = "#fdf6e3";
  rows.forEach(([left, right], i) => {
    ctx.textAlign = "left";
    ctx.fillText(left, 368, 330 + i * 34);
    ctx.textAlign = "right";
    ctx.fillText(right, 852, 330 + i * 34);
  });
  ctx.textAlign = "center";

  // Relic collection
  drawPanel(ctx, 922, 204, 322, 252);
  ctx.fillStyle = "#ffd94d";
  ctx.font = "bold 22px Georgia, serif";
  ctx.fillText(`RELICS ${run.relics.length}/${SCALE.relics}`, 1083, 232);
  ctx.font = "bold 16.5px Georgia, serif";
  ctx.fillStyle = "#fdf6e3";
  run.relics.slice(0, 9).forEach((id, i) => {
    const relic = relicById(id);
    ctx.textAlign = "left";
    ctx.fillText(`${relic.icon} ${relic.name}`, 948, 266 + i * 22);
  });
  if (run.relics.length > 9) {
    ctx.textAlign = "center";
    ctx.fillText(`+${run.relics.length - 9} more relics`, 1083, 266 + 9 * 22);
  }
  ctx.textAlign = "center";

  // Deck collection strip
  ctx.fillStyle = "#ffd94d";
  ctx.font = "bold 22px Georgia, serif";
  ctx.fillText(`FINAL DECK — ${run.deck.length} CARDS (of ${SCALE.cards} in the ledger)`, w / 2, 492);
  const scale = 0.62;
  const cw = CARD_W * scale;
  const show = Math.min(run.deck.length, 11);
  const totalW = show * cw + (show - 1) * 12;
  run.deck.slice(0, show).forEach((cardId, i) => {
    drawCard(ctx, cardById(cardId), w / 2 - totalW / 2 + i * (cw + 12), 516, { scale });
  });

  drawButton(game, ctx, w / 2 - 160, 676, 380, 62, "▶  NEW RUN", "new-run", null, { fontSize: 26 });
}
