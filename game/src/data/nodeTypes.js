// Map node kinds: glyph, colour and the name printed under every node so the
// branching map reads at contact-sheet size without a legend lookup.
export const NODE_TYPES = {
  combat: { glyph: "⚔", label: "FIGHT", color: "#ff8a5c" },
  elite: { glyph: "☠", label: "ELITE", color: "#ff5a4d" },
  rest: { glyph: "🔥", label: "REST", color: "#ffd94d" },
  shop: { glyph: "🪙", label: "SHOP", color: "#f2e6c9" },
  event: { glyph: "?", label: "EVENT", color: "#b78bff" },
  treasure: { glyph: "💎", label: "RELIC", color: "#6fe3ff" },
  boss: { glyph: "♛", label: "BOSS", color: "#ff3d7e" },
};

export function nodeType(kind) {
  return NODE_TYPES[kind] || NODE_TYPES.combat;
}
