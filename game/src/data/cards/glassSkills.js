// Glass skills and powers: seeing through things, then stepping through them.
export const GLASS_SKILLS = [
  { id: "glass-veil", name: "Glass Veil", suit: "glass", cost: 1, type: "skill", block: 8, rarity: "common" },
  { id: "clear-sight", name: "Clear Sight", suit: "glass", cost: 0, type: "skill", draw: 2, rarity: "common" },
  { id: "frosted-pane", name: "Frosted Pane", suit: "glass", cost: 1, type: "skill", block: 6, weak: 1, rarity: "common" },
  { id: "magnify", name: "Magnify", suit: "glass", cost: 1, type: "skill", vuln: 2, draw: 1, rarity: "common" },
  { id: "anneal", name: "Anneal", suit: "glass", cost: 1, type: "skill", block: 9, rarity: "common" },
  { id: "window-light", name: "Window Light", suit: "glass", cost: 0, type: "skill", energy: 1, draw: 1, exhaust: true, rarity: "common" },
  { id: "mirror-ward", name: "Mirror Ward", suit: "glass", cost: 2, type: "skill", block: 15, draw: 1, rarity: "uncommon" },
  { id: "prism-heart", name: "Prism Heart", suit: "glass", cost: 1, type: "skill", energy: 1, block: 5, rarity: "uncommon" },
  { id: "shattered-omen", name: "Shattered Omen", suit: "glass", cost: 1, type: "skill", weak: 2, vuln: 1, rarity: "uncommon" },
  { id: "glassblower-breath", name: "Glassblower's Breath", suit: "glass", cost: 2, type: "skill", block: 12, energy: 1, rarity: "uncommon" },
  { id: "cracked-lens", name: "Cracked Lens", suit: "glass", cost: 0, type: "skill", draw: 3, toll: 2, exhaust: true, rarity: "uncommon" },
  { id: "vitrine", name: "Vitrine", suit: "glass", cost: 1, type: "skill", block: 7, heal: 3, rarity: "uncommon" },
  { id: "crystal-mind", name: "Crystal Mind", suit: "glass", cost: 2, type: "power", drawPerTurn: 1, energyPerTurn: 0, rarity: "rare" },
  { id: "the-transparent-hand", name: "The Transparent Hand", suit: "glass", cost: 1, type: "power", chainBonus: 1, drawPerTurn: 1, rarity: "rare" },
  { id: "cathedral-window", name: "Cathedral Window", suit: "glass", cost: 3, type: "skill", block: 22, draw: 2, exhaust: true, rarity: "rare" },
  { id: "unbroken", name: "Unbroken", suit: "glass", cost: 2, type: "power", blockPerTurn: 5, rarity: "rare" },
];
