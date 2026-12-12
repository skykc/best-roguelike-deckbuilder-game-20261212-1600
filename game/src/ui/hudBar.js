// Top HUD: hero, act, floor, HP, gold, potions, score — every number, every frame.
import { HERO } from "../data/hero.js";
import { actByNumber } from "../data/acts.js";
import { scoreBreakdown } from "../engine/scoreRun.js";
import { potionByName } from "../engine/potionRules.js";
import { relicBarHtml } from "./relicBar.js";
import { pileCountersHtml } from "./pileCounters.js";

export function hudBarHtml(run, combat, opts = {}) {
  const act = actByNumber(run.act);
  const hpPct = Math.max(0, Math.round((run.hp / run.maxHp) * 100));
  const floor = run.nodeId ? Number(run.nodeId.split("-")[0]) + 1 : 0;
  const potions = run.potions.map((name, i) => {
    const p = potionByName(name);
    return `<button class="potion-btn" data-action="potion" data-i="${i}" title="${p.name} — ${p.desc} (key ${["Q", "W", "R", "F"][i] ?? ""})">${p.icon}</button>`;
  }).join("");
  return `<header class="hud">
    <div class="hud-left">
      <div class="hud-hero">${HERO.name} <small>${HERO.title}</small></div>
      <div class="hud-act">ACT ${run.act}/4 · ${act.name} · FLOOR ${floor}/${act.rows}${run.ascension ? ` · A${run.ascension}` : ""}</div>
    </div>
    <div class="hud-mid">
      <div class="hp-bar"><div class="hp-fill" style="width:${hpPct}%"></div>
        <span>❤ ${run.hp}/${run.maxHp}${combat?.block ? ` · 🛡 ${combat.block}` : ""}</span></div>
      ${relicBarHtml(run)}
    </div>
    <div class="hud-right">
      <div class="hud-nums">
        <span title="Gold">🪙 <b>${run.gold}</b></span>
        <span title="Run score">★ SCORE <b>${scoreBreakdown(run).total}</b></span>
        <span class="potion-slots" title="Potions">${potions || "<small>no potions</small>"}</span>
      </div>
      ${pileCountersHtml(run, combat)}
    </div>
    <div class="hud-btns">
      <button data-action="toggle-deck" title="View deck (D)">🂠 Deck</button>
      <button data-action="toggle-map" title="View map (M)">🗺 Map</button>
      <button data-action="toggle-mute" title="Mute (N)">${opts.muted ? "🔇" : "🔊"}</button>
    </div>
  </header>`;
}
