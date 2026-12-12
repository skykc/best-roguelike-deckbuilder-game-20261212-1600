// The roadside stall: cards, a relic, potions, and burning a card you hate.
import { cardHtml } from "./cardView.js";
import { cardInstance } from "../engine/runState.js";

export function shopHtml(run, shop, message) {
  const cards = shop.cards.map((item, i) => item.sold
    ? `<div class="card sold-card">SOLD</div>`
    : cardHtml(cardInstance(item.def.name), {
        price: item.price, attrs: `data-action="buy-card" data-i="${i}"`,
        cls: `shop-card ${run.gold >= item.price ? "affordable" : "too-expensive"}`,
      })).join("");
  const relic = shop.relic && !shop.relic.sold
    ? `<button class="shop-item" data-action="buy-relic">${shop.relic.relic.icon} <b>${shop.relic.relic.name}</b>
       <small>${shop.relic.relic.desc}</small><span>🪙 ${shop.relic.price}</span></button>`
    : `<div class="shop-item sold">Relic sold</div>`;
  const potions = shop.potions.map((item, i) => item.sold
    ? `<div class="shop-item sold">Potion sold</div>`
    : `<button class="shop-item" data-action="buy-potion" data-i="${i}">${item.potion.icon} <b>${item.potion.name}</b>
       <small>${item.potion.desc}</small><span>🪙 ${item.price}</span></button>`).join("");
  return `<section class="shop-screen">
    <h2>🛒 THE CAUSEWAY STALL</h2>
    <p class="screen-sub">“Exact change, toll-keeper.” You carry <b>🪙 ${run.gold} gold</b> · deck <b>${run.deck.length} cards</b> · potions <b>${run.potions.length}</b></p>
    ${message ? `<div class="screen-message">${message}</div>` : ""}
    <div class="draft-row">${cards}</div>
    <div class="shop-row">${relic}${potions}
      <button class="shop-item" data-action="shop-remove-mode">🔥 <b>Burn a card</b>
        <small>Remove one card from your deck forever</small><span>🪙 ${shop.removalPrice}</span></button>
    </div>
    <button class="skip-btn" data-action="leave-node">Leave the stall → map <small>(Esc)</small></button>
  </section>`;
}
