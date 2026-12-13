// Shop pricing: every price is printed on the card, and removal has a price
// that climbs each time — the ledger charges for forgetting.
export const SHOP_PRICES = {
  common: 48,
  uncommon: 78,
  rare: 145,
  relicCommon: 150,
  relicUncommon: 210,
  relicRare: 290,
  potion: 52,
  removalBase: 75,
  removalStep: 25,
};

export function removalPrice(timesRemoved, discountPct = 0) {
  const raw = SHOP_PRICES.removalBase + timesRemoved * SHOP_PRICES.removalStep;
  return Math.round(raw * (1 - discountPct / 100));
}

export function discounted(price, discountPct = 0) {
  return Math.max(1, Math.round(price * (1 - discountPct / 100)));
}
