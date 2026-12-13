// Live run score from the printed formula, plus the stat block the victory
// screen and HUD share so the number never disagrees with itself.
import { computeScore } from "../data/scoreFormula.js";

export function scoreStats(run) {
  return {
    floors: run.floorsTotal,
    kills: run.stats.kills,
    elites: run.stats.elites,
    bosses: run.stats.bosses,
    gold: run.gold,
    hp: Math.max(0, run.hp),
    bestChain: run.stats.bestChain,
    tollPaid: run.stats.tollPaid,
  };
}

export function liveScore(run) {
  return computeScore(scoreStats(run));
}
