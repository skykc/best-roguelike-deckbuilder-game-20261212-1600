// Deck viewer overlay: every card in the deck as a mini card, counted by
// suit, so the plan you drafted is visible at a glance. [D] toggles.
import { cardById } from "../data/cards/allCards.js";
import { suitOf } from "../data/cards/suitInfo.js";
import { drawCard, CARD_W, CARD_H } from "./cardView.js";
import { drawTitle } from "./buttons.js";

export function drawDeckOverlay(game, ctx, w, h) {
  ctx.fillStyle = "rgba(6,4,10,0.94)";
  ctx.fillRect(0, 60, w, h - 96);
  const deck = game.run.deck;
  const bySuit = {};
  for (const id of deck) {
    const suit = cardById(id).suit;
    bySuit[suit] = (bySuit[suit] || 0) + 1;
  }
  const suitSummary = Object.entries(bySuit)
    .map(([suit, n]) => `${suitOf({ suit }).icon} ${suitOf({ suit }).name} ${n}`)
    .join("  ·  ");
  drawTitle(ctx, `YOUR DECK — ${deck.length} CARDS`, w / 2, 118, 36, "#ffd94d");
  ctx.fillStyle = "#fdf6e3";
  ctx.font = "bold 20px Georgia, serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(suitSummary, w / 2, 154);

  const scale = 0.62;
  const cw = CARD_W * scale;
  const ch = CARD_H * scale;
  const cols = 10;
  const gapX = (w - 80 - cols * cw) / (cols - 1);
  deck.slice(0, 40).forEach((cardId, i) => {
    const col = i % cols;
    const row = Math.floor(i / cols);
    drawCard(ctx, cardById(cardId), 40 + col * (cw + gapX), 182 + row * (ch + 14), { scale });
  });
  if (deck.length > 40) {
    ctx.fillStyle = "#ffd94d";
    ctx.font = "bold 20px Georgia, serif";
    ctx.fillText(`+${deck.length - 40} more cards in the ledger`, w / 2, 182 + 4 * (ch + 14) + 12);
  }
  ctx.fillStyle = "rgba(253,246,227,0.85)";
  ctx.font = "italic 18px Georgia, serif";
  ctx.fillText("press D or Esc to return", w / 2, h - 58);
}
