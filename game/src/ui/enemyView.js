// An enemy on stage: intent overhead, figure, HP bar, status stacks.
import { intentLabel } from "../engine/enemyIntents.js";
import { statusList } from "../engine/statusEffects.js";
import { enemyFigureSvg } from "../render/enemyFigure.js";
import { floatersFor } from "./damageNumbers.js";

export function enemyHtml(run, combat, enemy, index) {
  const dead = enemy.hp <= 0;
  const intent = intentLabel(enemy, combat);
  const hpPct = Math.max(0, Math.round((enemy.hp / enemy.maxHp) * 100));
  const statuses = statusList(enemy).map((s) =>
    `<span class="status-chip status-${s.kind}" title="${s.label}">${s.icon} ${s.value}</span>`).join("");
  const targeted = combat.targetIdx === index && !dead;
  return `<div class="enemy ${dead ? "enemy-dead" : ""} ${enemy.boss ? "enemy-boss" : ""} ${targeted ? "enemy-targeted" : ""}"
      data-action="target" data-i="${index}" title="Click to target ${enemy.name}">
    ${dead ? `<div class="intent intent-dead">TOLLED ✓</div>`
      : `<div class="intent ${intent.cls}">${intent.icon} ${intent.text}</div>`}
    <div class="enemy-figure">${enemyFigureSvg(enemy, enemy.boss ? 158 : 122)}${floatersFor(combat, enemy.uid)}</div>
    <div class="enemy-name">${enemy.boss ? "👑 " : enemy.elite ? "💀 " : ""}${enemy.name}</div>
    ${enemy.title ? `<div class="enemy-title">${enemy.title}</div>` : ""}
    <div class="enemy-hp"><div class="enemy-hp-fill" style="width:${hpPct}%"></div>
      <span>❤ ${Math.max(0, enemy.hp)}/${enemy.maxHp}${enemy.block ? ` · 🛡 ${enemy.block}` : ""}</span></div>
    <div class="status-row">${statuses}</div>
  </div>`;
}
