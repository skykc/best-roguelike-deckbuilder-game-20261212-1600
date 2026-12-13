// Relic hooks: every relic effect is a counted number summed across the
// collection, so the relic bar can print exactly what each icon is doing.
import { relicById } from "../data/relics/allRelics.js";

export function relicTotals(relicIds) {
  const totals = {
    startBlock: 0, maxHp: 0, startDraw: 0, goldBonus: 0, startToll: 0,
    burnBonus: 0, poisonBonus: 0, shopDiscount: 0, healAfterCombat: 0,
    startStrength: 0, blockBonus: 0, chainBonus: 0, goldNow: 0,
    maxEnergy: 0, drawPerTurn: 0, tollOnBreak: 0, weakBonus: 0,
    energyPerTurn: 0,
  };
  for (const id of relicIds) {
    const relic = relicById(id);
    if (relic.effect in totals) totals[relic.effect] += relic.value;
  }
  return totals;
}

export function hasRelic(relicIds, id) {
  return relicIds.includes(id);
}
