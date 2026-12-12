// Shop pricing rules for the roadside stalls of the causeway.
export const SHOP_PRICES = { common: 45, uncommon: 75, rare: 130, starter: 30, relic: 150, potion: 50, remove: 75 };
export function cardPrice(card, discountPct) {
  const base = SHOP_PRICES[card.rarity] ?? 60;
  return Math.max(5, Math.round(base * (1 - discountPct / 100)));
}
export function relicPrice(discountPct) { return Math.max(20, Math.round(SHOP_PRICES.relic * (1 - discountPct / 100))); }
export function removalPrice(removalsSoFar, discountPct) {
  return Math.max(10, Math.round((SHOP_PRICES.remove + removalsSoFar * 25) * (1 - discountPct / 100)));
}
