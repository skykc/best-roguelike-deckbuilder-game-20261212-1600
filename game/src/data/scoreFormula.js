// The run score, printed wherever the score appears. One formula, no secrets:
// floors climbed, foes felled, elites and bosses, gold kept, HP left, the
// longest chain — minus every point of toll you paid in blood.
export const SCORE_WEIGHTS = {
  floor: 100,
  kill: 40,
  elite: 150,
  boss: 400,
  gold: 1,
  hp: 5,
  bestChain: 25,
  tollPaid: -2,
};

export const SCORE_FORMULA_TEXT =
  "SCORE = floors×100 + kills×40 + elites×150 + bosses×400 + gold + HP×5 + best chain×25 − toll paid×2";

export function computeScore(stats) {
  const w = SCORE_WEIGHTS;
  return Math.max(0, Math.round(
    stats.floors * w.floor +
    stats.kills * w.kill +
    stats.elites * w.elite +
    stats.bosses * w.boss +
    stats.gold * w.gold +
    stats.hp * w.hp +
    stats.bestChain * w.bestChain +
    stats.tollPaid * w.tollPaid
  ));
}
