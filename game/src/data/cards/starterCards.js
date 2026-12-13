// The four cards every ledger-keeper starts with, one per suit, so the first
// hand already teaches chaining: play one suit, then break it for Toll.
export const STARTER_CARDS = [
  { id: "keepers-strike", name: "Keeper's Strike", suit: "ember", cost: 1, type: "attack", dmg: 6, rarity: "starter" },
  { id: "keepers-note", name: "Keeper's Note", suit: "ink", cost: 1, type: "attack", dmg: 4, poison: 2, rarity: "starter" },
  { id: "keepers-ward", name: "Keeper's Ward", suit: "salt", cost: 1, type: "skill", block: 7, rarity: "starter" },
  { id: "keepers-glance", name: "Keeper's Glance", suit: "glass", cost: 1, type: "skill", block: 4, draw: 1, rarity: "starter" },
];

// The starting deck: ten cards, weighted so Ember chains happen early.
export const STARTING_DECK_IDS = [
  "keepers-strike", "keepers-strike", "keepers-strike", "ember-strike",
  "keepers-note", "keepers-note", "keepers-ward", "keepers-ward",
  "keepers-glance", "stoke",
];
