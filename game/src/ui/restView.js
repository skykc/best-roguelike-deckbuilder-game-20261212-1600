// Rest site: mend a printed amount, or forge a card out of the deck forever.
import { drawBackdrop } from "../render/actBackdrop.js";
import { drawHero } from "../render/heroFigure.js";
import { restHealAmount } from "../engine/restRules.js";
import { cardById } from "../data/cards/allCards.js";
import { drawButton, drawTitle } from "./buttons.js";
import { drawPanel } from "./footerStrip.js";
import { roundRect } from "./cardView.js";

export function drawRest(game, ctx, w, h, time) {
  drawBackdrop(ctx, game.run.act, w, h, time);
  drawHero(ctx, w / 2 - 330, 420, 1.3, time);
  // Campfire
  const flicker = Math.sin(time * 9) * 6;
  const flame = ctx.createRadialGradient(w / 2 - 110, 520, 6, w / 2 - 110, 520, 90 + flicker);
  flame.addColorStop(0, "#fff3b0");
  flame.addColorStop(0.5, "#ff7a2f");
  flame.addColorStop(1, "transparent");
  ctx.fillStyle = flame;
  ctx.beginPath();
  ctx.arc(w / 2 - 110, 520, 90 + flicker, 0, Math.PI * 2);
  ctx.fill();
  ctx.font = "64px Georgia, serif";
  ctx.textAlign = "center";
  ctx.fillText("🔥", w / 2 - 110, 540);

  drawTitle(ctx, "REST SITE — THE LEDGER PAUSES", w / 2 + 120, 150, 38, "#ffd94d");
  ctx.fillStyle = "#fdf6e3";
  ctx.font = "italic 20px Georgia, serif";
  ctx.fillText(`HP ${game.run.hp}/${game.run.maxHp} · deck ${game.run.deck.length} cards`, w / 2 + 120, 196);

  if (!game.forging) {
    drawButton(game, ctx, w / 2 - 40, 250, 460, 76,
      `🔥 MEND — heal ${restHealAmount(game.run)} HP`, "rest-mend", null, { fontSize: 26 });
    drawButton(game, ctx, w / 2 - 40, 352, 460, 76,
      "🔨 FORGE — remove 1 card forever", "rest-forge-open", null, { fontSize: 24 });
    drawButton(game, ctx, w / 2 - 40, 454, 460, 60,
      "Leave without resting", "leave-room", null, { fontSize: 21 });
  } else {
    drawPanel(ctx, w / 2 - 60, 232, 560, 452);
    ctx.fillStyle = "#ffd94d";
    ctx.font = "bold 23px Georgia, serif";
    ctx.textAlign = "center";
    ctx.fillText("Choose a card to forge away:", w / 2 + 220, 268);
    game.run.deck.slice(0, 12).forEach((cardId, i) => {
      const card = cardById(cardId);
      const col = i % 2;
      const row = Math.floor(i / 2);
      const x = w / 2 - 36 + col * 276;
      const y = 292 + row * 60;
      const hovered = game.hoverAction === "rest-forge-pick" && game.hoverData === i;
      ctx.fillStyle = hovered ? "rgba(122,92,8,0.95)" : "rgba(24,18,34,0.92)";
      roundRect(ctx, x, y, 264, 50, 10);
      ctx.fill();
      ctx.strokeStyle = "#ffd94d";
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.fillStyle = "#fdf6e3";
      ctx.font = "bold 17px Georgia, serif";
      ctx.textAlign = "left";
      ctx.textBaseline = "middle";
      ctx.fillText(`${card.cost}⚡ ${card.name}`, x + 14, y + 26);
      game.hits.add(x, y, 264, 50, "rest-forge-pick", i);
    });
    drawButton(game, ctx, w / 2 + 60, 656, 320, 50, "Back", "rest-forge-close", null, { fontSize: 20 });
  }
}
