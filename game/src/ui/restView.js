// Rest site: mend, forge a card, or study — the fire is already lit.
import { restHealAmount } from "../engine/restRules.js";
import { cardHtml } from "./cardView.js";

export function restHtml(run, mode, message) {
  if (mode === "forge") {
    const cards = run.deck.map((card, i) => card.up ? "" :
      cardHtml(card, { attrs: `data-action="forge-pick" data-i="${i}"`, cls: "draft-card small-card" })).join("");
    return `<section class="rest-screen"><h2>🔨 FORGE — PICK A CARD TO UPGRADE</h2>
      <p class="screen-sub">Upgraded cards deal +3 damage and gain +3 Block, forever.</p>
      <div class="deck-grid">${cards}</div>
      <button class="skip-btn" data-action="rest-back">Back to the fire</button></section>`;
  }
  return `<section class="rest-screen"><h2>🔥 REST SITE</h2>
    <p class="screen-sub">A fire, a kettle, and nobody charging for either. ❤ ${run.hp}/${run.maxHp}</p>
    ${message ? `<div class="screen-message">${message}</div>` : ""}
    <div class="event-choices">
      <button class="event-choice" data-action="rest-mend"><b>1. Mend</b><small>Heal ${restHealAmount(run)} HP</small></button>
      <button class="event-choice" data-action="rest-forge"><b>2. Forge</b><small>Upgrade one of ${run.deck.length} cards (+3/+3)</small></button>
      <button class="event-choice" data-action="rest-study"><b>3. Study</b><small>Next fight starts with +2 Toll</small></button>
    </div></section>`;
}
