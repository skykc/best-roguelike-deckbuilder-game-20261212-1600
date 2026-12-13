// Salt skills and powers: walls, cures, and the patience of preserved things.
export const SALT_SKILLS = [
  { id: "salt-wall", name: "Salt Wall", suit: "salt", cost: 1, type: "skill", block: 10, rarity: "common" },
  { id: "brine-bath", name: "Brine Bath", suit: "salt", cost: 1, type: "skill", heal: 5, rarity: "common" },
  { id: "crust-armor", name: "Crust Armor", suit: "salt", cost: 1, type: "skill", block: 7, draw: 1, rarity: "common" },
  { id: "preserve", name: "Preserve", suit: "salt", cost: 0, type: "skill", block: 4, rarity: "common" },
  { id: "salt-circle", name: "Salt Circle", suit: "salt", cost: 2, type: "skill", block: 18, rarity: "common" },
  { id: "mineral-tonic", name: "Mineral Tonic", suit: "salt", cost: 1, type: "skill", heal: 4, energy: 1, rarity: "common" },
  { id: "bastion-of-brine", name: "Bastion of Brine", suit: "salt", cost: 2, type: "skill", block: 20, toll: 2, rarity: "uncommon" },
  { id: "salt-ward", name: "Salt Ward", suit: "salt", cost: 1, type: "skill", block: 8, weak: 1, all: true, rarity: "uncommon" },
  { id: "deep-cure", name: "Deep Cure", suit: "salt", cost: 2, type: "skill", heal: 10, rarity: "uncommon" },
  { id: "evaporation", name: "Evaporation", suit: "salt", cost: 1, type: "skill", draw: 2, block: 5, rarity: "uncommon" },
  { id: "salt-pact", name: "Salt Pact", suit: "salt", cost: 0, type: "skill", block: 12, toll: 3, exhaust: true, rarity: "uncommon" },
  { id: "tide-pool", name: "Tide Pool", suit: "salt", cost: 1, type: "skill", block: 6, heal: 3, draw: 1, rarity: "uncommon" },
  { id: "heart-of-salt", name: "Heart of Salt", suit: "salt", cost: 2, type: "power", blockPerTurn: 4, rarity: "rare" },
  { id: "the-preserving-hand", name: "The Preserving Hand", suit: "salt", cost: 1, type: "power", healPerTurn: 2, rarity: "rare" },
  { id: "cathedral-of-salt", name: "Cathedral of Salt", suit: "salt", cost: 3, type: "skill", block: 30, heal: 8, exhaust: true, rarity: "rare" },
  { id: "unbreakable-crust", name: "Unbreakable Crust", suit: "salt", cost: 2, type: "power", str: 1, blockPerTurn: 3, rarity: "rare" },
];
