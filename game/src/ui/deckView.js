// Deck viewer: every card Tessa carries, grouped and counted by suit.
import { cardHtml } from "./cardView.js";
import { SUITS } from "../data/hero.js";

export function deckHtml(run, opts = {}) {
  const bySuit = {};
  for (const card of run.deck) bySuit[card.def.suit] = (bySuit[card.def.suit] || 0) + 1;
  const suitLine = Object.entries(bySuit)
    .map(([suit, n]) => `<span style="color:${SUITS[suit].color}">${SUITS[suit].icon} ${suit} ×${n}</span>`).join(" · ");
  const sorted = [...run.deck].sort((a, b) => a.def.suit.localeCompare(b.def.suit) || a.def.cost - b.def.cost);
  const cards = sorted.map((card) => cardHtml(card, { cls: "small-card" })).join("");
  return `<section class="deck-screen"><h2>🂠 TESSA'S DECK — ${run.deck.length} CARDS</h2>
    <p class="screen-sub">${suitLine} · upgraded ${run.deck.filter((c) => c.up).length}</p>
    <div class="deck-grid">${cards}</div>
    ${opts.closeButton === false ? "" : `<button class="skip-btn" data-action="close-overlay">Close <small>(Esc)</small></button>`}
  </section>`;
}
