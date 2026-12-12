// One card, face up: cost orb, suit frame, art, rules, chain preview.
import { SUITS } from "../data/hero.js";
import { cardArtSvg } from "../render/cardIcon.js";
import { cardRulesText, rarityLabel } from "./cardText.js";

export function cardHtml(card, opts = {}) {
  const def = card.def;
  const s = SUITS[def.suit];
  const cls = ["card", `rarity-${def.rarity}`, opts.playable === false ? "unplayable" : "", opts.cls ?? ""].join(" ");
  const chainTag = opts.chainPreview ? `<div class="card-chain-tag">${opts.chainPreview}</div>` : "";
  return `<div class="${cls}" style="--suit:${s.color};--suit-dark:${s.dark}" ${opts.attrs ?? ""} title="${def.name}">
    <div class="card-cost">${def.cost}</div>
    <div class="card-name">${def.name}${card.up ? "+" : ""}</div>
    ${cardArtSvg(def)}
    <div class="card-type">${s.icon} ${def.suit} · ${def.kind} · ${rarityLabel(def.rarity)}</div>
    <div class="card-text">${cardRulesText(card)}</div>
    ${chainTag}
    ${opts.keyHint ? `<div class="card-key">${opts.keyHint}</div>` : ""}
    ${opts.price != null ? `<div class="card-price">🪙 ${opts.price}</div>` : ""}
  </div>`;
}
