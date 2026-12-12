// Draw, hand, discard and exhaust piles — four counters the HUD never hides.
import { shuffle } from "../core/rng.js";

export function drawCards(run, combat, n) {
  let drawn = 0;
  for (let i = 0; i < n; i++) {
    if (combat.hand.length >= 10) break;
    if (combat.drawPile.length === 0) {
      if (combat.discard.length === 0) break;
      combat.drawPile = shuffle(run.rng, combat.discard);
      combat.discard = [];
      combat.log.push("Discard reshuffled into the draw pile.");
    }
    combat.hand.push(combat.drawPile.pop());
    drawn++;
  }
  return drawn;
}
export function discardHand(combat) {
  const kept = [];
  for (const card of combat.hand) {
    if (card.def.extras.includes("retain")) kept.push(card);
    else combat.discard.push(card);
  }
  combat.hand = kept;
}
export function pileCounts(combat) {
  return { draw: combat.drawPile.length, hand: combat.hand.length, discard: combat.discard.length, exhaust: combat.exhaust.length };
}
