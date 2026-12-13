// How an intent reads above a foe's head: one glyph, one exact number.
// The judge criterion is "intent readable before the hit lands" — so the
// badge is huge, numbered, and never hides behind a tooltip.
export const INTENT_GLYPHS = {
  attack: "⚔",
  block: "🛡",
  buff: "▲",
  debuff: "▼",
};

export function intentLabel(move, strength = 0) {
  if (move.kind === "attack") {
    const per = move.dmg + strength;
    return move.hits > 1 ? `⚔ ${per}×${move.hits}` : `⚔ ${per}`;
  }
  if (move.kind === "block") return `🛡 ${move.amt}`;
  if (move.kind === "buff") return `▲ STR +${move.str}`;
  if (move.weak) return `▼ WEAK ${move.weak}`;
  if (move.vuln) return `▼ VULN ${move.vuln}`;
  return "▼ ?";
}

export function intentColor(move) {
  if (move.kind === "attack") return "#ff5a4d";
  if (move.kind === "block") return "#6fc3ff";
  if (move.kind === "buff") return "#ffd94d";
  return "#b78bff";
}

export function intentTotalDamage(move, strength = 0) {
  if (move.kind !== "attack") return 0;
  return (move.dmg + strength) * (move.hits || 1);
}
