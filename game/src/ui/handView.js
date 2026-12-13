// The hand: fanned cards along the bottom, hovered card lifts and grows,
// key numbers printed, chain bonus already added into the rules text.
import { cardById } from "../data/cards/allCards.js";
import { drawCard, CARD_W, CARD_H } from "./cardView.js";
import { chainBonusFor } from "../engine/chainCombo.js";
import { suitsChain } from "../data/cards/suitInfo.js";

export function handLayout(count, w) {
  const spacing = count <= 5 ? 166 : Math.min(166, (w - 400) / Math.max(1, count - 1));
  const totalW = spacing * (count - 1) + CARD_W;
  const startX = (w - totalW) / 2 + 44;
  return { spacing, startX, y: 558 };
}

export function drawHand(game, ctx, w) {
  const combat = game.combat;
  const hand = combat.piles.hand;
  const { spacing, startX, y } = handLayout(hand.length, w);
  const extra = combat.totals.chainBonus + combat.powers.chainBonus;

  hand.forEach((cardId, i) => {
    const card = cardById(cardId);
    const hovered = game.hoverAction === "play-card" && game.hoverData === i;
    const affordable = combat.energy >= card.cost;
    // Preview the chain bonus this card would gain if played now.
    let previewBonus = 0;
    if (combat.chain.suit && suitsChain(combat.chain.suit, card.suit)) {
      previewBonus = chainBonusFor({ suit: combat.chain.suit, count: combat.chain.count + 1 }, extra);
    }
    const cx = startX + i * spacing;
    const cy = hovered ? y - 34 : y;
    drawCard(ctx, card, cx, cy, {
      affordable,
      hovered,
      keyNumber: i + 1,
      chainBonus: previewBonus,
      strength: combat.powers.strength,
      scale: hovered ? 1.07 : 1,
    });
    game.hits.add(cx, cy, CARD_W, CARD_H, "play-card", i);
  });
}
