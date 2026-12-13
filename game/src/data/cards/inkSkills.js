// Ink skills and powers: reading ahead, rewriting fate, weakening the opposition.
export const INK_SKILLS = [
  { id: "read-ahead", name: "Read Ahead", suit: "ink", cost: 0, type: "skill", draw: 2, rarity: "common" },
  { id: "paper-shield", name: "Paper Shield", suit: "ink", cost: 1, type: "skill", block: 7, draw: 1, rarity: "common" },
  { id: "blotting-paper", name: "Blotting Paper", suit: "ink", cost: 1, type: "skill", block: 9, rarity: "common" },
  { id: "footnote", name: "Footnote", suit: "ink", cost: 0, type: "skill", draw: 1, energy: 1, exhaust: true, rarity: "common" },
  { id: "smudge", name: "Smudge", suit: "ink", cost: 1, type: "skill", weak: 2, rarity: "common" },
  { id: "index-card", name: "Index Card", suit: "ink", cost: 1, type: "skill", draw: 3, rarity: "common" },
  { id: "marginalia", name: "Marginalia", suit: "ink", cost: 1, type: "skill", block: 6, poison: 3, rarity: "uncommon" },
  { id: "rewrite", name: "Rewrite", suit: "ink", cost: 1, type: "skill", draw: 2, energy: 1, rarity: "uncommon" },
  { id: "dark-archive", name: "Dark Archive", suit: "ink", cost: 2, type: "skill", block: 14, draw: 1, rarity: "uncommon" },
  { id: "errata-slip", name: "Errata Slip", suit: "ink", cost: 0, type: "skill", vuln: 2, draw: 1, rarity: "uncommon" },
  { id: "sealed-letter", name: "Sealed Letter", suit: "ink", cost: 1, type: "skill", block: 8, heal: 3, rarity: "uncommon" },
  { id: "inkwell-pact", name: "Inkwell Pact", suit: "ink", cost: 0, type: "skill", draw: 3, toll: 3, exhaust: true, rarity: "uncommon" },
  { id: "living-manuscript", name: "Living Manuscript", suit: "ink", cost: 2, type: "power", drawPerTurn: 1, rarity: "rare" },
  { id: "venomous-inkwell", name: "Venomous Inkwell", suit: "ink", cost: 1, type: "power", poisonPerTurn: 2, rarity: "rare" },
  { id: "the-unwritten-page", name: "The Unwritten Page", suit: "ink", cost: 2, type: "skill", draw: 4, energy: 1, exhaust: true, rarity: "rare" },
  { id: "editors-eye", name: "Editor's Eye", suit: "ink", cost: 1, type: "power", weak: 1, vuln: 1, all: true, rarity: "rare" },
];
