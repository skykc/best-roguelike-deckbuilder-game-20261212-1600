// Salt attacks: heavy, preserving, and very hard to argue with.
export const SALT_ATTACKS = [
  { id: "salt-strike", name: "Salt Strike", suit: "salt", cost: 1, type: "attack", dmg: 8, rarity: "common" },
  { id: "brine-blow", name: "Brine Blow", suit: "salt", cost: 1, type: "attack", dmg: 6, block: 4, rarity: "common" },
  { id: "crystal-edge", name: "Crystal Edge", suit: "salt", cost: 1, type: "attack", dmg: 9, rarity: "common" },
  { id: "preserved-wrath", name: "Preserved Wrath", suit: "salt", cost: 2, type: "attack", dmg: 16, rarity: "common" },
  { id: "salt-in-wound", name: "Salt in the Wound", suit: "salt", cost: 1, type: "attack", dmg: 5, vuln: 2, rarity: "common" },
  { id: "tide-hammer", name: "Tide Hammer", suit: "salt", cost: 2, type: "attack", dmg: 12, weak: 1, rarity: "common" },
  { id: "pillar-of-salt", name: "Pillar of Salt", suit: "salt", cost: 2, type: "attack", dmg: 13, block: 8, rarity: "uncommon" },
  { id: "brine-lance", name: "Brine Lance", suit: "salt", cost: 1, type: "attack", dmg: 10, toll: 1, rarity: "uncommon" },
  { id: "saltstorm", name: "Saltstorm", suit: "salt", cost: 2, type: "attack", dmg: 9, all: true, rarity: "uncommon" },
  { id: "cured-blade", name: "Cured Blade", suit: "salt", cost: 1, type: "attack", dmg: 7, heal: 2, rarity: "uncommon" },
  { id: "dead-sea-debt", name: "Dead Sea Debt", suit: "salt", cost: 2, type: "attack", dmg: 18, toll: 4, rarity: "uncommon" },
  { id: "granite-salt", name: "Granite Salt", suit: "salt", cost: 1, type: "attack", dmg: 6, block: 6, rarity: "uncommon" },
  { id: "the-salt-tax", name: "The Salt Tax", suit: "salt", cost: 3, type: "attack", dmg: 26, rarity: "rare" },
  { id: "white-tide", name: "White Tide", suit: "salt", cost: 3, type: "attack", dmg: 15, all: true, block: 10, rarity: "rare" },
  { id: "sodium-heart", name: "Sodium Heart", suit: "salt", cost: 2, type: "attack", dmg: 11, str: 1, rarity: "rare" },
  { id: "lot-wife", name: "Lot's Wife Looks Back", suit: "salt", cost: 2, type: "attack", dmg: 14, weak: 2, vuln: 2, exhaust: true, rarity: "rare" },
];
