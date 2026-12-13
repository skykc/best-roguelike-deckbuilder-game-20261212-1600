// Card icons: one big glyph per card family so the hand reads at a glance —
// sword for attacks, shield for block, flame for burn, drop for poison.
export function cardGlyph(card) {
  if (card.type === "power") return "★";
  if (card.dmg && card.all) return "💥";
  if (card.dmg) return "⚔";
  if (card.block) return "🛡";
  if (card.burn) return "🔥";
  if (card.poison) return "☠";
  if (card.heal) return "✚";
  if (card.draw) return "🃏";
  if (card.energy) return "⚡";
  return "◆";
}

export function rarityColor(rarity) {
  if (rarity === "rare") return "#ffd94d";
  if (rarity === "uncommon") return "#6fc3ff";
  if (rarity === "starter") return "#c9b8a3";
  return "#e8e2d4";
}

export function rarityLabel(rarity) {
  return rarity.toUpperCase();
}
