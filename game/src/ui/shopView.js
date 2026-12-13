// The shop: five cards, two relics, two potions, removal — prices printed
// on everything, gold counted at the top, sold items crossed out.
import { drawBackdrop } from "../render/actBackdrop.js";
import { cardById } from "../data/cards/allCards.js";
import { relicById } from "../data/relics/allRelics.js";
import { potionById } from "../data/potions.js";
import { drawCard, CARD_W, roundRect } from "./cardView.js";
import { drawButton, drawTitle } from "./buttons.js";
import { drawPanel } from "./footerStrip.js";
import { fmt } from "../core/formatNumbers.js";

export function drawShop(game, ctx, w, h, time) {
  drawBackdrop(ctx, game.run.act, w, h, time);
  const shop = game.shop;
  drawTitle(ctx, `🪙 THE SALTMARKET STALL — you hold ${fmt(game.run.gold)} gold`, w / 2, 126, 34, "#ffd94d");
  if (shop.discount) {
    ctx.fillStyle = "#9be15d";
    ctx.font = "bold 19px Georgia, serif";
    ctx.textAlign = "center";
    ctx.fillText(`relic discount −${shop.discount}% already applied to every price`, w / 2, 160);
  }

  const scale = 0.92;
  const cardW = CARD_W * scale;
  const gap = 26;
  const totalW = cardW * 5 + gap * 4;
  shop.cards.forEach((item, i) => {
    const x = (w - totalW) / 2 + i * (cardW + gap);
    const hovered = game.hoverAction === "shop-card" && game.hoverData === i;
    drawCard(ctx, cardById(item.cardId), x, hovered && !item.sold ? 182 : 190, {
      affordable: !item.sold && game.run.gold >= item.price,
      hovered: hovered && !item.sold,
      scale,
    });
    priceTag(ctx, x + cardW / 2, 412, item);
    if (!item.sold) game.hits.add(x, 182, cardW, 212 * scale + 40, "shop-card", i);
  });

  // Relics and potions row
  let x = 70;
  const y = 462;
  shop.relics.forEach((item, i) => {
    const relic = relicById(item.relicId);
    drawPanel(ctx, x, y, 372, 104);
    ctx.textAlign = "left";
    ctx.textBaseline = "middle";
    ctx.fillStyle = "#fdf6e3";
    ctx.font = "bold 21px Georgia, serif";
    ctx.fillText(`${relic.icon} ${relic.name}`, x + 18, y + 30);
    ctx.font = "17px Georgia, serif";
    ctx.fillStyle = "rgba(253,246,227,0.9)";
    ctx.fillText(relic.text, x + 18, y + 60);
    priceTag(ctx, x + 310, y + 82, item);
    if (!item.sold) game.hits.add(x, y, 372, 104, "shop-relic", i);
    x += 396;
  });
  shop.potions.forEach((item, i) => {
    const potion = potionById(item.potionId);
    drawPanel(ctx, x, y, 168, 104);
    ctx.textAlign = "center";
    ctx.font = "40px Georgia, serif";
    ctx.fillText(potion.icon, x + 84, y + 36);
    ctx.fillStyle = "#fdf6e3";
    ctx.font = "bold 15.5px Georgia, serif";
    ctx.fillText(potion.name, x + 84, y + 68);
    priceTag(ctx, x + 84, y + 90, item);
    if (!item.sold) game.hits.add(x, y, 168, 104, "shop-potion", i);
    x += 186;
  });

  drawButton(game, ctx, 70, 596, 520, 64,
    `🔨 REMOVE A CARD — ${shop.removalPrice} gold (deck ${game.run.deck.length})`,
    "shop-remove-open", null, { fontSize: 22, disabled: game.run.gold < shop.removalPrice });
  drawButton(game, ctx, w - 430, 596, 360, 64, "Leave the stall →", "leave-room", null, { fontSize: 24 });

  if (game.removing) drawRemovalPicker(game, ctx, w, h);
}

function priceTag(ctx, x, y, item) {
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.font = "bold 23px Georgia, serif";
  if (item.sold) {
    ctx.fillStyle = "#ff5a4d";
    ctx.fillText("SOLD", x, y);
  } else {
    ctx.fillStyle = "#ffd94d";
    ctx.fillText(`🪙 ${item.price}`, x, y);
  }
}

function drawRemovalPicker(game, ctx, w, h) {
  ctx.fillStyle = "rgba(6,4,10,0.92)";
  ctx.fillRect(0, 60, w, h - 96);
  drawTitle(ctx, `REMOVE ONE CARD — ${game.shop.removalPrice} gold`, w / 2, 130, 34, "#ffd94d");
  game.run.deck.slice(0, 18).forEach((cardId, i) => {
    const card = cardById(cardId);
    const col = i % 3;
    const row = Math.floor(i / 3);
    const x = w / 2 - 520 + col * 356;
    const y = 176 + row * 66;
    const hovered = game.hoverAction === "shop-remove-pick" && game.hoverData === i;
    ctx.fillStyle = hovered ? "rgba(122,92,8,0.95)" : "rgba(24,18,34,0.94)";
    roundRect(ctx, x, y, 340, 54, 11);
    ctx.fill();
    ctx.strokeStyle = "#ffd94d";
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.fillStyle = "#fdf6e3";
    ctx.font = "bold 19px Georgia, serif";
    ctx.textAlign = "left";
    ctx.textBaseline = "middle";
    ctx.fillText(`${card.cost}⚡ ${card.name}`, x + 16, y + 28);
    game.hits.add(x, y, 340, 54, "shop-remove-pick", i);
  });
  drawButton(game, ctx, w / 2 - 140, 600, 280, 56, "Back", "shop-remove-close", null, { fontSize: 22 });
}
