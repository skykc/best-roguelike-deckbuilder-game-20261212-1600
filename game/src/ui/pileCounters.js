// Deck, draw, discard and exhaust counters — the deckbuilder's vital signs.
import { pileCounts } from "../engine/deckPiles.js";

export function pileCountersHtml(run, combat) {
  const p = combat ? pileCounts(combat) : { draw: run.deck.length, hand: 0, discard: 0, exhaust: 0 };
  return `<div class="pile-counters">
    <span class="pile" title="Cards in your deck">🂠 DECK <b>${run.deck.length}</b></span>
    <span class="pile" title="Draw pile">⬇ DRAW <b>${p.draw}</b></span>
    <span class="pile" title="Hand">✋ HAND <b>${p.hand}</b></span>
    <span class="pile" title="Discard pile">♻ DISCARD <b>${p.discard}</b></span>
    <span class="pile" title="Exhausted">🔥 EXHAUST <b>${p.exhaust}</b></span>
  </div>`;
}
