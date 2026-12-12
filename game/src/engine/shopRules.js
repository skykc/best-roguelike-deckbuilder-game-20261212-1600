// Roadside stalls: five cards, a relic, two potions, and card removal.
import { sample, pick } from "../core/rng.js";
import { draftPool } from "../data/cards/allCards.js";
import { POTIONS } from "../data/potions.js";
import { cardPrice, relicPrice, removalPrice } from "../data/shopStock.js";
import { rollRelic } from "./rewards.js";
import { relicStat, grantRelic } from "./relicHooks.js";
import { addGold, cardInstance, potionSlots } from "./runState.js";
import { potionByName } from "./potionRules.js";

export function stockShop(run) {
  const discount = relicStat(run, "shopDiscount");
  return {
    cards: sample(run.rng, draftPool(), 5).map((def) => ({ def, price: cardPrice(def, discount), sold: false })),
    relic: (() => { const r = rollRelic(run, ["common", "uncommon", "rare"]); return r ? { relic: r, price: relicPrice(discount), sold: false } : null; })(),
    potions: sample(run.rng, POTIONS, 2).map((p) => ({ potion: potionByName(p[0]), price: Math.round(p[4] * (1 - discount / 100)), sold: false })),
    removalPrice: removalPrice(run.removals, discount),
  };
}
export function buyCard(run, shop, i) {
  const item = shop.cards[i];
  if (!item || item.sold || run.gold < item.price) return null;
  addGold(run, -item.price); item.sold = true;
  run.deck.push(cardInstance(item.def.name));
  return `Bought ${item.def.name} for ${item.price} gold. Deck: ${run.deck.length} cards.`;
}
export function buyRelic(run, shop) {
  if (!shop.relic || shop.relic.sold || run.gold < shop.relic.price) return null;
  addGold(run, -shop.relic.price); shop.relic.sold = true;
  grantRelic(run, shop.relic.relic.name);
  return `Bought relic ${shop.relic.relic.name}.`;
}
export function buyPotion(run, shop, i) {
  const item = shop.potions[i];
  if (!item || item.sold || run.gold < item.price) return null;
  if (run.potions.length >= potionSlots(run, relicStat)) return "Potion slots full.";
  addGold(run, -item.price); item.sold = true;
  run.potions.push(item.potion.name);
  return `Bought ${item.potion.name}.`;
}
export function removeCardAt(run, shop, deckIndex) {
  if (run.gold < shop.removalPrice || !run.deck[deckIndex]) return null;
  addGold(run, -shop.removalPrice);
  const [gone] = run.deck.splice(deckIndex, 1);
  run.removals += 1;
  shop.removalPrice = removalPrice(run.removals, relicStat(run, "shopDiscount"));
  return `The stallkeeper burns ${gone.name}. Deck: ${run.deck.length} cards.`;
}
export { pick };
