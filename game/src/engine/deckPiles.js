// Draw, hand, discard and exhaust piles — all counted on screen at all times.
import { shuffle } from "../core/rng.js";

export function makePiles(rng, deckIds) {
  return {
    drawPile: shuffle(rng, deckIds),
    hand: [],
    discardPile: [],
    exhaustPile: [],
  };
}

export function drawCards(rng, piles, count) {
  const drawn = [];
  for (let i = 0; i < count; i++) {
    if (piles.drawPile.length === 0) {
      if (piles.discardPile.length === 0) break;
      piles.drawPile = shuffle(rng, piles.discardPile);
      piles.discardPile = [];
    }
    const id = piles.drawPile.pop();
    piles.hand.push(id);
    drawn.push(id);
  }
  return drawn;
}

export function discardHand(piles) {
  piles.discardPile.push(...piles.hand);
  piles.hand = [];
}

export function pileCounts(piles) {
  return {
    draw: piles.drawPile.length,
    hand: piles.hand.length,
    discard: piles.discardPile.length,
    exhaust: piles.exhaustPile.length,
  };
}
