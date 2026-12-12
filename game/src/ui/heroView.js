// Tessa on stage: figure, HP/Block, status stacks, chain and Toll readouts.
import { HERO, SUITS } from "../data/hero.js";
import { statusList } from "../engine/statusEffects.js";
import { heroFigureSvg } from "../render/heroFigure.js";
import { floatersFor } from "./damageNumbers.js";
import { chainBonusPerLink } from "../engine/chainCombo.js";

export function heroHtml(run, combat) {
  const statuses = statusList(combat).map((s) =>
    `<span class="status-chip status-${s.kind}" title="${s.label}">${s.icon} ${s.value}</span>`).join("");
  const chain = combat.chain;
  const chainHtml = chain.count > 0
    ? `<div class="chain-readout" style="--suit:${SUITS[chain.suit].color}">${SUITS[chain.suit].chainName} ×${chain.count}` +
      `<small>next link +${chain.count * chainBonusPerLink(run, combat)} · break it: +${chain.count >= 2 ? chain.count : 0} Toll</small></div>`
    : `<div class="chain-readout chain-idle">NO CHAIN<small>play one suit in a row to build it</small></div>`;
  return `<div class="hero-stage">
    <div class="hero-figure">${heroFigureSvg(116)}${floatersFor(combat, "hero")}</div>
    <div class="enemy-name">${HERO.name}</div>
    <div class="enemy-hp hero-hp"><div class="enemy-hp-fill hero-fill" style="width:${Math.max(0, Math.round(run.hp / run.maxHp * 100))}%"></div>
      <span>❤ ${run.hp}/${run.maxHp}${combat.block ? ` · 🛡 ${combat.block}` : ""}</span></div>
    <div class="status-row">${statuses}</div>
    ${chainHtml}
    <div class="toll-readout">◉ TOLL <b>${combat.toll}</b>
      <button class="toll-spend" data-action="spend-toll" ${combat.toll >= 3 ? "" : "disabled"} title="Spend 3 Toll: +1 Energy, draw 1 (key T)">spend 3 → +1⚡ draw 1</button>
    </div>
  </div>`;
}
