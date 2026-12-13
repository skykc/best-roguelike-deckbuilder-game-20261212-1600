// Ink attacks: poison that keeps writing after the hand stops moving.
export const INK_ATTACKS = [
  { id: "ink-stab", name: "Ink Stab", suit: "ink", cost: 1, type: "attack", dmg: 6, poison: 2, rarity: "common" },
  { id: "quill-thrust", name: "Quill Thrust", suit: "ink", cost: 1, type: "attack", dmg: 8, rarity: "common" },
  { id: "blot-strike", name: "Blot Strike", suit: "ink", cost: 0, type: "attack", dmg: 3, poison: 1, rarity: "common" },
  { id: "margin-cut", name: "Margin Cut", suit: "ink", cost: 1, type: "attack", dmg: 5, draw: 1, rarity: "common" },
  { id: "footnote-fang", name: "Footnote Fang", suit: "ink", cost: 1, type: "attack", dmg: 4, poison: 3, rarity: "common" },
  { id: "double-entry", name: "Double Entry", suit: "ink", cost: 1, type: "attack", dmg: 4, hits: 2, rarity: "common" },
  { id: "redacted-blade", name: "Redacted Blade", suit: "ink", cost: 2, type: "attack", dmg: 12, weak: 1, rarity: "uncommon" },
  { id: "venom-verse", name: "Venom Verse", suit: "ink", cost: 1, type: "attack", dmg: 3, poison: 5, rarity: "uncommon" },
  { id: "crossed-out", name: "Crossed Out", suit: "ink", cost: 2, type: "attack", dmg: 15, toll: 2, rarity: "uncommon" },
  { id: "inkstorm", name: "Inkstorm", suit: "ink", cost: 2, type: "attack", dmg: 7, all: true, poison: 2, rarity: "uncommon" },
  { id: "silent-annotation", name: "Silent Annotation", suit: "ink", cost: 1, type: "attack", dmg: 7, vuln: 2, rarity: "uncommon" },
  { id: "poison-pen-letter", name: "Poison Pen Letter", suit: "ink", cost: 1, type: "attack", dmg: 2, poison: 4, draw: 1, rarity: "uncommon" },
  { id: "final-redaction", name: "The Final Redaction", suit: "ink", cost: 3, type: "attack", dmg: 20, poison: 6, rarity: "rare" },
  { id: "ghost-writer", name: "Ghost Writer", suit: "ink", cost: 2, type: "attack", dmg: 6, hits: 3, rarity: "rare" },
  { id: "ink-of-ending", name: "Ink of Ending", suit: "ink", cost: 2, type: "attack", dmg: 10, poison: 8, exhaust: true, rarity: "rare" },
  { id: "colophon-curse", name: "Colophon Curse", suit: "ink", cost: 3, type: "attack", dmg: 16, all: true, weak: 2, rarity: "rare" },
];
