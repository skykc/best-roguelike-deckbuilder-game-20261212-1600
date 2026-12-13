// How to play: the whole game on one panel — chain, toll, intents, map,
// draft, score formula — with the scale counted at the bottom.
import { SCALE_STRIP } from "../data/scaleStrip.js";
import { SCORE_FORMULA_TEXT } from "../data/scoreFormula.js";
import { drawPanel } from "./footerStrip.js";
import { drawTitle } from "./buttons.js";

const HELP_LINES = [
  ["⚔ THE ROAD", "4 acts × 10 floors of branching rooms. Fight, elite, rest, shop, event, relic — the boss crowns every act. Reach the Glass Cathedral and face THE FIRST KEEPER."],
  ["🃏 THE HAND", "Draw 5 cards, spend Energy (⚡ orb, bottom left). Click a card or press 1–9. Click a foe to aim. E ends the turn."],
  ["⛓ THE CHAIN", "Play one suit (Ember ▲ / Ink ● / Salt ◆ / Glass ✦) in a row: EMBER CHAIN ×3 pays bonus damage and Block on every link."],
  ["✚ THE TOLL", "Break the chain with a new suit and earn Toll tokens per link broken. Spend 3 Toll for +1 Energy and a card [T]. Toll cards cost HP — TOLL PAID is written down forever."],
  ["👁 THE INTENT", "Every foe prints its exact next move above its head: ⚔ 14, ⚔ 7×3, 🛡 16, ▲ STR +2, ▼ WEAK 2. Plan against the number."],
  ["☠ STATUS", "Burn and Poison tick for their stacks. Weak cuts damage 25%. Vulnerable adds 50%. Stacks are printed on chips."],
  ["💎 SPOILS", "Draft 1 of 3 cards after every fight. Elites and bosses drop relics. Potions sit top-right — click to drink."],
];

export function drawHelpOverlay(game, ctx, w, h) {
  ctx.fillStyle = "rgba(6,4,10,0.94)";
  ctx.fillRect(0, 60, w, h - 96);
  drawPanel(ctx, w / 2 - 540, 92, 1080, 596);
  drawTitle(ctx, "HOW THE LEDGER WORKS", w / 2, 140, 38, "#ffd94d");
  let y = 196;
  ctx.textBaseline = "middle";
  for (const [head, body] of HELP_LINES) {
    ctx.textAlign = "left";
    ctx.fillStyle = "#ffd94d";
    ctx.font = "bold 21px Georgia, serif";
    ctx.fillText(head, w / 2 - 500, y);
    ctx.fillStyle = "#fdf6e3";
    ctx.font = "19px Georgia, serif";
    wrapTwo(ctx, body, w / 2 - 300, y, 780);
    y += 62;
  }
  ctx.textAlign = "center";
  ctx.fillStyle = "#ffb02f";
  ctx.font = "bold 18px Georgia, serif";
  ctx.fillText(SCORE_FORMULA_TEXT, w / 2, y + 8);
  ctx.fillStyle = "rgba(253,246,227,0.85)";
  ctx.font = "bold 17px Georgia, serif";
  ctx.fillText(SCALE_STRIP, w / 2, y + 40);
  ctx.font = "italic 17px Georgia, serif";
  ctx.fillText("press H or Esc to return", w / 2, y + 68);
}

function wrapTwo(ctx, text, x, y, maxWidth) {
  const words = text.split(" ");
  let line = "";
  let row = 0;
  for (const word of words) {
    const trial = line ? line + " " + word : word;
    if (ctx.measureText(trial).width > maxWidth && line) {
      ctx.fillText(line, x, y - 12 + row * 24);
      line = word;
      row += 1;
    } else line = trial;
  }
  if (line) ctx.fillText(line, x, y - 12 + row * 24);
}
