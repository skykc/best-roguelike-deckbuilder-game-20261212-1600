// The combat stage: backdrop, hero, enemies with intents, mini-map, log, hand.
import { backdropStyle, backdropSvg } from "../render/actBackdrop.js";
import { heroHtml } from "./heroView.js";
import { enemyHtml } from "./enemyView.js";
import { handHtml } from "./handView.js";
import { miniMapHtml } from "./mapView.js";
import { combatLogHtml } from "./combatLog.js";
import { calloutHtml } from "./calloutLayer.js";
import { actByNumber } from "../data/acts.js";

export function combatHtml(run, combat, shake = "") {
  const act = actByNumber(run.act);
  const nodeLabel = { combat: "⚔ Combat", elite: "💀 Elite", boss: "👑 Boss" }[combat.nodeType] ?? combat.nodeType;
  return `<section class="combat-screen ${shake}" style="${backdropStyle(run.act)}">
    ${backdropSvg(run.act)}
    <div class="combat-banner">ACT ${run.act} · ${act.name.toUpperCase()} · ${nodeLabel.toUpperCase()} · TURN ${combat.turn}</div>
    ${calloutHtml(combat)}
    <div class="stage">
      ${heroHtml(run, combat)}
      <div class="enemies">${combat.enemies.map((e, i) => enemyHtml(run, combat, e, i)).join("")}</div>
      <div class="stage-side">${miniMapHtml(run)}${combatLogHtml(run, combat)}</div>
    </div>
    ${handHtml(run, combat)}
  </section>`;
}
