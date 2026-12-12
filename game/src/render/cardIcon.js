// Card art: a suit sigil over a kind glyph, drawn as inline SVG.
import { SUITS } from "../data/hero.js";

const KIND_GLYPH = { ATK: "⚔", SKL: "🛡", POW: "✦" };
export function cardArtSvg(def) {
  const s = SUITS[def.suit];
  return `<svg class="card-art" viewBox="0 0 100 62">
    <defs><linearGradient id="g-${def.id}" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="${s.dark}"/><stop offset="1" stop-color="#120a18"/>
    </linearGradient></defs>
    <rect width="100" height="62" fill="url(#g-${def.id})"/>
    <circle cx="50" cy="31" r="21" fill="none" stroke="${s.color}" stroke-width="2.4" opacity=".9"/>
    <circle cx="50" cy="31" r="14" fill="${s.color}" opacity=".22"/>
    <text x="50" y="41" text-anchor="middle" font-size="24">${KIND_GLYPH[def.kind]}</text>
    <text x="12" y="20" font-size="13">${s.icon}</text>
    <text x="80" y="54" font-size="13" opacity=".8">${s.icon}</text>
  </svg>`;
}
export function suitChip(suit) {
  const s = SUITS[suit];
  return `<span class="suit-chip" style="--suit:${s.color}">${s.icon} ${suit}</span>`;
}
