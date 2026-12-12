// Reward draft: pick 1 of 3 cards, see the gold and relic you already banked.
import { cardHtml } from "./cardView.js";
import { cardInstance } from "../engine/runState.js";
import { SUITS } from "../data/hero.js";

function deckCompositionHtml(run) {
  const bySuit = {};
  for (const card of run.deck) bySuit[card.def.suit] = (bySuit[card.def.suit] || 0) + 1;
  const suits = Object.entries(bySuit)
    .map(([suit, n]) => `<span style="color:${SUITS[suit].color}">${SUITS[suit].icon} ${suit} ×${n}</span>`).join(" · ");
  return `<div class="deck-summary">Your deck now: <b>${run.deck.length} cards</b> — ${suits}<br>
    <small>Chain one suit for bonus damage and Block; break it and the toll pays Toll tokens. Toll cards are wild.</small></div>`;
}

export function draftHtml(run, rewards) {
  const cards = rewards.draft.map((def, i) =>
    cardHtml(cardInstance(def.name), { attrs: `data-action="draft-pick" data-i="${i}"`, cls: "draft-card", keyHint: String(i + 1) })).join("");
  return `<section class="draft-screen">
    <h2>THE TOLL IS PAID — CHOOSE 1 OF 3</h2>
    <p class="screen-sub">Banked: <b>🪙 +${rewards.gold} gold</b>${rewards.heal ? ` · <b>❤ +${rewards.heal} HP</b>` : ""}` +
    `${rewards.potion ? ` · potion <b>${rewards.potion}</b>` : ""}` +
    `${rewards.relic ? ` · relic <b>${rewards.relic.icon} ${rewards.relic.name}</b> (${rewards.relic.desc})` : ""}` +
    ` · deck will grow to <b>${run.deck.length + 1} cards</b></p>
    <div class="draft-row">${cards}</div>
    <button class="skip-btn" data-action="draft-skip">Skip — keep the deck lean (${run.deck.length} cards) <small>(S)</small></button>
    ${deckCompositionHtml(run)}
  </section>`;
}
