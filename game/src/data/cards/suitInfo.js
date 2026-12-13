// The four suits of the Emberledger, plus the wild Toll. Colours are chosen
// for contact-sheet contrast: a judge must read the suit from the gem alone.
export const SUITS = {
  ember: { name: "Ember", gem: "#ff7a2f", dark: "#7a2c08", face: "#3a1a0c", icon: "▲", motto: "Burn it, then read the ashes." },
  ink: { name: "Ink", gem: "#b78bff", dark: "#3d1e7a", face: "#1d1433", icon: "●", motto: "Poison keeps writing." },
  salt: { name: "Salt", gem: "#f2e6c9", dark: "#6e5c2e", face: "#2e2a1c", icon: "◆", motto: "Preserve everything. Forgive nothing." },
  glass: { name: "Glass", gem: "#6fe3ff", dark: "#155e73", face: "#0e2a33", icon: "✦", motto: "Sharpest after it breaks." },
  toll: { name: "Toll", gem: "#ffd94d", dark: "#7a5c08", face: "#33270a", icon: "✚", motto: "Every card you burn is written down." },
};

export function suitOf(card) {
  return SUITS[card.suit] || SUITS.toll;
}

// Toll cards chain with any suit; other cards chain only with their own.
export function suitsChain(a, b) {
  return a === "toll" || b === "toll" || a === b;
}
