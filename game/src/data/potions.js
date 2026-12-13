// Eighteen potions. Click a potion in combat to drink it; the numbers are on
// the label because nobody reads fine print mid-boss-fight.
export const POTIONS = [
  { id: "ember-draught", name: "Ember Draught", icon: "🧪", color: "#ff7a2f", effect: "damage", value: 20, text: "Deal 20 damage." },
  { id: "ink-vial", name: "Ink Vial", icon: "🫙", color: "#b78bff", effect: "poison", value: 8, text: "Apply 8 Poison." },
  { id: "salt-tonic", name: "Salt Tonic", icon: "🧂", color: "#f2e6c9", effect: "heal", value: 16, text: "Heal 16 HP." },
  { id: "glass-elixir", name: "Glass Elixir", icon: "💎", color: "#6fe3ff", effect: "draw", value: 3, text: "Draw 3 cards." },
  { id: "toll-oil", name: "Toll Oil", icon: "🪙", color: "#ffd94d", effect: "energy", value: 2, text: "Gain 2 Energy." },
  { id: "brine-shield", name: "Brine Shield", icon: "🛡", color: "#6fc3ff", effect: "block", value: 18, text: "Gain 18 Block." },
  { id: "furnace-brew", name: "Furnace Brew", icon: "🔥", color: "#ff5a4d", effect: "strength", value: 2, text: "Gain 2 Strength." },
  { id: "ashen-ale", name: "Ashen Ale", icon: "🍺", color: "#c98a4d", effect: "heal", value: 10, text: "Heal 10 HP." },
  { id: "venom-ink", name: "Venom Ink", icon: "🖋", color: "#8b5cf6", effect: "poison", value: 12, text: "Apply 12 Poison." },
  { id: "prism-water", name: "Prism Water", icon: "🌈", color: "#6fe3ff", effect: "drawEnergy", value: 2, text: "Draw 2, gain 1 Energy." },
  { id: "keepers-reserve", name: "Keeper's Reserve", icon: "🍷", color: "#ff3d7e", effect: "heal", value: 24, text: "Heal 24 HP." },
  { id: "cinder-bomb", name: "Cinder Bomb", icon: "💣", color: "#ff7a2f", effect: "damageAll", value: 14, text: "Deal 14 to ALL foes." },
  { id: "weakening-salts", name: "Weakening Salts", icon: "▼", color: "#b78bff", effect: "weakAll", value: 2, text: "ALL foes gain 2 Weak." },
  { id: "vulnerability-ink", name: "Vulnerability Ink", icon: "◎", color: "#ff5a4d", effect: "vulnAll", value: 2, text: "ALL foes gain 2 Vulnerable." },
  { id: "chain-oil", name: "Chain Oil", icon: "⛓", color: "#ffd94d", effect: "toll", value: 4, text: "Gain 4 Toll tokens." },
  { id: "glass-heart-tonic", name: "Glass Heart Tonic", icon: "🤍", color: "#e8fbff", effect: "blockHeal", value: 12, text: "Gain 12 Block, heal 8." },
  { id: "ember-heart-tonic", name: "Ember Heart Tonic", icon: "❤", color: "#ff7a2f", effect: "burn", value: 10, text: "Apply 10 Burn." },
  { id: "the-last-sip", name: "The Last Sip", icon: "✚", color: "#ffd94d", effect: "fullReset", value: 1, text: "Heal 12, draw 2, +1 Energy." },
];

export function potionById(id) {
  return POTIONS.find((p) => p.id === id) || POTIONS[0];
}
