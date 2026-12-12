// Relic hooks: every relic is a stat, and every stat is summed in one place.
import { RELIC_BY_NAME } from "../data/relics/allRelics.js";

export function relicStat(run, stat) {
  return run.relics.reduce((sum, name) => {
    const r = RELIC_BY_NAME.get(name);
    return sum + (r && r.stat === stat ? r.value : 0);
  }, 0);
}
export function grantRelic(run, name) {
  if (!run.relics.includes(name)) run.relics.push(name);
  if (RELIC_BY_NAME.get(name)?.stat === "maxHp") {
    run.maxHp += RELIC_BY_NAME.get(name).value;
    run.hp += RELIC_BY_NAME.get(name).value;
  }
}
export function unownedRelics(run, all) { return all.filter((r) => !run.relics.includes(r.name)); }
