// The ledger margin: last combat events plus one of Tessa's 600 notes.
import { commentaryLine } from "../data/commentary.js";
import { makeRng } from "../core/rng.js";

export function combatLogHtml(run, combat) {
  const lines = combat.log.slice(-5).map((l) => `<div>${l}</div>`).join("");
  // Margin note is seeded by run + turn so re-renders never reshuffle it.
  const note = commentaryLine(makeRng(run.seed + combat.turn * 7919 + run.act * 104729));
  return `<aside class="combat-log"><div class="log-title">📒 LEDGER</div>${lines}
    <div class="log-note">“${note}”</div></aside>`;
}
