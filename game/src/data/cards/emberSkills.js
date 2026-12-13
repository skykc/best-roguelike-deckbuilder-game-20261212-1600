// Ember skills and powers: stoking, guarding with heat, and paying tolls in blood.
export const EMBER_SKILLS = [
  { id: "stoke", name: "Stoke the Archive", suit: "ember", cost: 0, type: "skill", energy: 1, rarity: "common" },
  { id: "ashen-guard", name: "Ashen Guard", suit: "ember", cost: 1, type: "skill", block: 8, rarity: "common" },
  { id: "warm-hands", name: "Warm Hands", suit: "ember", cost: 1, type: "skill", block: 5, draw: 1, rarity: "common" },
  { id: "smoke-screen", name: "Smoke Screen", suit: "ember", cost: 1, type: "skill", block: 6, weak: 1, rarity: "common" },
  { id: "banked-fire", name: "Banked Fire", suit: "ember", cost: 1, type: "skill", block: 11, rarity: "common" },
  { id: "ember-draft", name: "Ember Draft", suit: "ember", cost: 0, type: "skill", draw: 2, toll: 1, rarity: "common" },
  { id: "iron-hearth", name: "Iron Hearth", suit: "ember", cost: 2, type: "skill", block: 16, rarity: "uncommon" },
  { id: "feed-the-flame", name: "Feed the Flame", suit: "ember", cost: 1, type: "skill", burn: 6, rarity: "uncommon" },
  { id: "cauterize", name: "Cauterize", suit: "ember", cost: 1, type: "skill", heal: 6, toll: 2, rarity: "uncommon" },
  { id: "heat-shimmer", name: "Heat Shimmer", suit: "ember", cost: 1, type: "skill", block: 7, vuln: 2, rarity: "uncommon" },
  { id: "kindling-pact", name: "Kindling Pact", suit: "ember", cost: 0, type: "skill", energy: 2, toll: 4, exhaust: true, rarity: "uncommon" },
  { id: "ember-wardens", name: "Ember Wardens", suit: "ember", cost: 2, type: "skill", block: 10, burn: 3, all: true, rarity: "uncommon" },
  { id: "heart-of-the-furnace", name: "Heart of the Furnace", suit: "ember", cost: 2, type: "power", str: 2, rarity: "rare" },
  { id: "eternal-pilot-light", name: "Eternal Pilot Light", suit: "ember", cost: 1, type: "power", energyPerTurn: 1, rarity: "rare" },
  { id: "ashen-phoenix-rite", name: "Ashen Phoenix Rite", suit: "ember", cost: 3, type: "skill", heal: 14, block: 10, exhaust: true, rarity: "rare" },
  { id: "written-in-fire", name: "Written in Fire", suit: "ember", cost: 2, type: "power", chainBonus: 2, rarity: "rare" },
];
