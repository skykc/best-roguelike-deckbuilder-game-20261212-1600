// Rest sites: mend, forge, or study the ledger — pick one, the road waits.
import { relicStat } from "./relicHooks.js";

export function restHealAmount(run) {
  const base = Math.round(run.maxHp * 0.38) + relicStat(run, "restHeal");
  return run.ascension >= 3 ? Math.round(base * 0.75) : base;
}
export function doRest(run) {
  const amount = Math.min(restHealAmount(run), run.maxHp - run.hp);
  run.hp += amount;
  return `Tessa mends by the fire: +${amount} HP (${run.hp}/${run.maxHp}).`;
}
export function doForge(run, deckIndex) {
  const card = run.deck[deckIndex];
  if (!card || card.up) return null;
  card.up = true;
  return `Forged ${card.name}+ : +3 damage, +3 Block, forever.`;
}
export function doStudy(run) {
  run.pendingToll += 2;
  return "Tessa studies the ledger: next fight starts with +2 Toll.";
}
