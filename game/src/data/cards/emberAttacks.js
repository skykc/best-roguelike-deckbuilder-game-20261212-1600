// Ember attacks: the suit that burns first and reads the ashes later.
// Ember cards lean on Burn stacks and raw damage; chaining Ember feeds the chain bonus.
export const EMBER_ATTACKS = [
  { id: "ember-strike", name: "Ember Strike", suit: "ember", cost: 1, type: "attack", dmg: 7, rarity: "common" },
  { id: "cinder-lash", name: "Cinder Lash", suit: "ember", cost: 1, type: "attack", dmg: 5, burn: 2, rarity: "common" },
  { id: "ashfall-blow", name: "Ashfall Blow", suit: "ember", cost: 1, type: "attack", dmg: 6, vuln: 1, rarity: "common" },
  { id: "kindled-edge", name: "Kindled Edge", suit: "ember", cost: 0, type: "attack", dmg: 4, rarity: "common" },
  { id: "furnace-swing", name: "Furnace Swing", suit: "ember", cost: 2, type: "attack", dmg: 14, rarity: "common" },
  { id: "spark-volley", name: "Spark Volley", suit: "ember", cost: 1, type: "attack", dmg: 3, hits: 3, rarity: "common" },
  { id: "searing-brand", name: "Searing Brand", suit: "ember", cost: 1, type: "attack", dmg: 4, burn: 4, rarity: "uncommon" },
  { id: "ledger-of-flame", name: "Ledger of Flame", suit: "ember", cost: 2, type: "attack", dmg: 11, burn: 3, draw: 1, rarity: "uncommon" },
  { id: "pyre-keeper", name: "Pyre Keeper's Oath", suit: "ember", cost: 2, type: "attack", dmg: 9, toll: 3, burn: 5, rarity: "uncommon" },
  { id: "wildfire-arc", name: "Wildfire Arc", suit: "ember", cost: 2, type: "attack", dmg: 8, all: true, burn: 2, rarity: "uncommon" },
  { id: "coal-heart", name: "Coal Heart Thrust", suit: "ember", cost: 1, type: "attack", dmg: 9, toll: 2, rarity: "uncommon" },
  { id: "bellows-breath", name: "Bellows Breath", suit: "ember", cost: 1, type: "attack", dmg: 6, energy: 1, rarity: "uncommon" },
  { id: "inferno-entry", name: "Inferno Entry", suit: "ember", cost: 3, type: "attack", dmg: 24, burn: 4, rarity: "rare" },
  { id: "phoenix-margin", name: "Phoenix Margin", suit: "ember", cost: 2, type: "attack", dmg: 13, heal: 4, rarity: "rare" },
  { id: "last-coal", name: "The Last Coal", suit: "ember", cost: 1, type: "attack", dmg: 5, hits: 2, burn: 3, exhaust: true, rarity: "rare" },
  { id: "crown-of-cinders", name: "Crown of Cinders", suit: "ember", cost: 3, type: "attack", dmg: 18, all: true, rarity: "rare" },
];
