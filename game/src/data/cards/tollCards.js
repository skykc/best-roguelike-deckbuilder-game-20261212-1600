// Toll cards: the wild suit. They belong to every suit for chaining, and they
// always collect — in HP, recorded forever in the ledger as TOLL PAID.
export const TOLL_CARDS = [
  { id: "toll-of-ashes", name: "Toll of Ashes", suit: "toll", cost: 1, type: "attack", dmg: 12, toll: 3, rarity: "uncommon" },
  { id: "toll-of-pages", name: "Toll of Pages", suit: "toll", cost: 0, type: "skill", draw: 3, toll: 2, rarity: "uncommon" },
  { id: "toll-of-salt", name: "Toll of Salt", suit: "toll", cost: 1, type: "skill", block: 14, toll: 3, rarity: "rare" },
  { id: "the-final-toll", name: "The Final Toll", suit: "toll", cost: 2, type: "attack", dmg: 22, toll: 6, exhaust: true, rarity: "rare" },
];
