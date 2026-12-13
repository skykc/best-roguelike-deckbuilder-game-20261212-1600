// Reward draft: the spoils counted at the top, then 1 of 3 named cards,
// large. Skipping is allowed and priced in score honesty: +0, no shame.
import { drawBackdrop } from "../render/actBackdrop.js";
import { cardById } from "../data/cards/allCards.js";
import { relicById } from "../data/relics/allRelics.js";
import { potionById } from "../data/potions.js";
import { drawCard, CARD_W } from "./cardView.js";
import { drawButton, drawTitle } from "./buttons.js";
import { drawPanel } from "./footerStrip.js";

export function drawDraft(game, ctx, w, h, time) {
  drawBackdrop(ctx, game.run.act, w, h, time);
  const reward = game.reward;
  drawTitle(ctx, reward.kind === "boss" ? "♛ BOSS FELLED — CHOOSE YOUR SPOILS" : "VICTORY — DRAFT 1 OF 3 CARDS", w / 2, 138, 38, "#ffd94d");

  const spoils = [`🪙 +${reward.gold} gold`];
  if (reward.healed) spoils.push(`❤ healed ${reward.healed}`);
  if (reward.relicId) spoils.push(`${relicById(reward.relicId).icon} relic: ${relicById(reward.relicId).name}`);
  if (reward.potionId) spoils.push(`${potionById(reward.potionId).icon} potion: ${potionById(reward.potionId).name}`);
  ctx.fillStyle = "#fdf6e3";
  ctx.font = "bold 23px Georgia, serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(spoils.join("   ·   "), w / 2, 186);
  if (reward.relicId) {
    ctx.font = "italic 19px Georgia, serif";
    ctx.fillStyle = "#ffd94d";
    ctx.fillText(relicById(reward.relicId).text, w / 2, 220);
  }

  const scale = 1.42;
  const cardW = CARD_W * scale;
  const gap = 64;
  const totalW = cardW * 3 + gap * 2;
  reward.offers.forEach((cardId, i) => {
    const card = cardById(cardId);
    const x = (w - totalW) / 2 + i * (cardW + gap);
    const hovered = game.hoverAction === "draft-pick" && game.hoverData === i;
    drawPanel(ctx, x - 12, 252, cardW + 24, 212 * scale + 24, hovered ? "rgba(60,44,10,0.92)" : "rgba(14,10,20,0.75)");
    drawCard(ctx, card, x, hovered ? 256 : 264, { hovered, keyNumber: i + 1, scale });
    game.hits.add(x, 256, cardW, 212 * scale, "draft-pick", i);
  });

  drawButton(game, ctx, w / 2 - 150, 606, 300, 58, "SKIP — take nothing", "draft-skip", null, { fontSize: 21 });
  ctx.fillStyle = "rgba(253,246,227,0.85)";
  ctx.font = "italic 18px Georgia, serif";
  ctx.textAlign = "center";
  ctx.fillText(`deck will hold ${game.run.deck.length + 1} cards · keys 1–3 also choose`, w / 2, 692);
}
