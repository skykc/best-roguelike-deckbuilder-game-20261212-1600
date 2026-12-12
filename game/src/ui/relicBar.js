// The relic bar: every relic Tessa carries, icon and count always visible.
import { RELIC_BY_NAME } from "../data/relics/allRelics.js";

export function relicBarHtml(run) {
  const icons = run.relics.map((name) => {
    const r = RELIC_BY_NAME.get(name);
    return `<span class="relic-icon rarity-${r.rarity}" title="${r.name} — ${r.desc}">${r.icon}</span>`;
  }).join("");
  return `<div class="relic-bar"><span class="relic-count">RELICS ${run.relics.length}</span>${icons}</div>`;
}
export function relicListHtml(run) {
  return run.relics.map((name) => {
    const r = RELIC_BY_NAME.get(name);
    return `<div class="relic-row rarity-${r.rarity}"><span class="relic-icon">${r.icon}</span>
      <div><b>${r.name}</b><small>${r.desc}</small></div></div>`;
  }).join("");
}
