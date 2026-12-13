// One card, drawn big: cost orb, suit gem, name, glyph, numbered rules text.
// Affordable cards glow; unaffordable cards dim but stay readable.
import { suitOf } from "../data/cards/suitInfo.js";
import { cardGlyph, rarityColor } from "../render/cardIcon.js";
import { cardTextLines, wrapText } from "./cardText.js";

export const CARD_W = 152;
export const CARD_H = 212;

export function drawCard(ctx, card, x, y, opts = {}) {
  const { affordable = true, hovered = false, keyNumber = null, chainBonus = 0, strength = 0, scale = 1 } = opts;
  const suit = suitOf(card);
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  if (!affordable) ctx.globalAlpha = 0.55;

  // Body
  const grad = ctx.createLinearGradient(0, 0, 0, CARD_H);
  grad.addColorStop(0, suit.face);
  grad.addColorStop(1, "#120e18");
  ctx.fillStyle = grad;
  roundRect(ctx, 0, 0, CARD_W, CARD_H, 14);
  ctx.fill();
  ctx.strokeStyle = hovered ? "#ffd94d" : suit.gem;
  ctx.lineWidth = hovered ? 5 : 3.5;
  if (hovered) { ctx.shadowColor = "#ffd94d"; ctx.shadowBlur = 18; }
  ctx.stroke();
  ctx.shadowBlur = 0;

  // Rarity stripe
  ctx.fillStyle = rarityColor(card.rarity);
  roundRect(ctx, 0, 0, CARD_W, 10, 5);
  ctx.fill();

  // Cost orb
  ctx.fillStyle = affordable ? "#ffd94d" : "#6e5c2e";
  ctx.beginPath();
  ctx.arc(26, 32, 21, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = "#241207";
  ctx.lineWidth = 3;
  ctx.stroke();
  ctx.fillStyle = "#241207";
  ctx.font = "bold 28px Georgia, serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(String(card.cost), 26, 34);

  // Suit gem + name of suit
  ctx.fillStyle = suit.gem;
  ctx.font = "bold 19px Georgia, serif";
  ctx.textAlign = "right";
  ctx.fillText(`${suit.icon} ${suit.name.toUpperCase()}`, CARD_W - 10, 30);

  // Card name, up to two lines
  ctx.fillStyle = "#fdf6e3";
  ctx.font = "bold 18px Georgia, serif";
  ctx.textAlign = "center";
  const nameLines = wrapText(ctx, card.name, CARD_W - 18).slice(0, 2);
  nameLines.forEach((line, i) => ctx.fillText(line, CARD_W / 2, 62 + i * 21));

  // Glyph
  ctx.font = "42px Georgia, serif";
  ctx.fillText(cardGlyph(card), CARD_W / 2, 62 + nameLines.length * 21 + 26);

  // Rules text
  ctx.font = "bold 15.5px Georgia, serif";
  ctx.fillStyle = "#f2e6c9";
  const lines = cardTextLines(card, chainBonus, strength).slice(0, 4);
  const textTop = 148;
  lines.forEach((line, i) => {
    ctx.fillStyle = line.startsWith("TOLL") ? "#ffd94d" : "#f2e6c9";
    ctx.fillText(line, CARD_W / 2, textTop + i * 19);
  });

  // Key hint
  if (keyNumber !== null) {
    ctx.fillStyle = "rgba(0,0,0,0.65)";
    roundRect(ctx, CARD_W - 30, CARD_H - 30, 24, 24, 6);
    ctx.fill();
    ctx.fillStyle = "#ffd94d";
    ctx.font = "bold 16px Georgia, serif";
    ctx.fillText(String(keyNumber), CARD_W - 18, CARD_H - 17);
  }
  ctx.restore();
}

export function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}
