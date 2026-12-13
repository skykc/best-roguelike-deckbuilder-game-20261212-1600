// The shop: five cards, two relics, two potions, and card removal — every
// price printed, discounts from relics applied before you see the number.
import { shuffle, pick } from "../core/rng.js";
import { DRAFT_POOL } from "../data/cards/allCards.js";
import { relicsOfRarity } from "../data/relics/allRelics.js";
import { POTIONS } from "../data/potions.js";
import { SHOP_PRICES, discounted, removalPrice } from "../data/shopStock.js";
import { relicTotals } from "./relicHooks.js";

export function rollShop(run) {
  const discount = relicTotals(run.relics).shopDiscount;
  const cards = shuffle(run.rng, DRAFT_POOL).slice(0, 5).map((card) => ({
    cardId: card.id,
    price: discounted(SHOP_PRICES[card.rarity] || 60, discount),
    sold: false,
  }));
  const relicPool = ["common", "uncommon", "rare"]
    .flatMap((r) => relicsOfRarity(r))
    .filter((r) => !run.relics.includes(r.id));
  const relics = shuffle(run.rng, relicPool).slice(0, 2).map((relic) => ({
    relicId: relic.id,
    price: discounted(
      relic.rarity === "rare" ? SHOP_PRICES.relicRare
        : relic.rarity === "uncommon" ? SHOP_PRICES.relicUncommon
        : SHOP_PRICES.relicCommon, discount),
    sold: false,
  }));
  const potions = [0, 1].map(() => ({
    potionId: pick(run.rng, POTIONS).id,
    price: discounted(SHOP_PRICES.potion, discount),
    sold: false,
  }));
  return {
    cards, relics, potions,
    removalPrice: removalPrice(run.removals, discount),
    discount,
  };
}

export function canAfford(run, price) {
  return run.gold >= price;
}
