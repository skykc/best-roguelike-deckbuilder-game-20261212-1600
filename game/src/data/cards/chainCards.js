// Chain cards: they read the current suit chain and pay out on its length.
export const CHAIN_CARDS = [
  ["Second Link", 1, "Ember", "ATK", 6, 0, "chainHit2", "common"],
  ["Third Link", 1, "Salt", "ATK", 6, 0, "chainHit3", "common"],
  ["Keep the Rhythm", 0, "Verdigris", "SKL", 0, 4, "chainBlock2", "common"],
  ["Unbroken", 1, "Violet", "SKL", 0, 6, "chainDraw", "uncommon"],
  ["Chain Lightning Ledger", 2, "Ember", "ATK", 9, 0, "chainHit3 aoe", "uncommon"],
  ["The Long Chain", 2, "Salt", "ATK", 10, 0, "chainHit4", "uncommon"],
  ["Rivets in a Row", 1, "Verdigris", "SKL", 0, 8, "chainBlock3", "uncommon"],
  ["Break It and Bank It", 1, "Toll", "SKL", 0, 0, "breakBank", "rare"],
  ["Chain of Nine Tolls", 3, "Violet", "ATK", 14, 0, "chainHit5", "rare"],
  ["Perpetual Motion Toll", 2, "Toll", "POW", 0, 0, "powerChainDraw", "rare"],
];
