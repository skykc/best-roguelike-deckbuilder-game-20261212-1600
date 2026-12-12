// Run score with the formula printed wherever the score appears.
export function scoreBreakdown(run) {
  const s = run.stats;
  const parts = [
    ["Floors climbed", s.floors, 40],
    ["Enemies tolled", s.kills, 25],
    ["Elites felled", s.elites, 120],
    ["Bosses paid in full", s.bosses, 400],
    ["Relics carried", run.relics.length, 60],
    ["Gold in purse", run.gold, 1],
    ["HP remaining", Math.max(0, run.hp), 3],
    ["Chains broken for toll", s.chainsBroken, 15],
    ["Longest chain", s.maxChain, 30],
    ["Turns taken", s.turns, -2],
  ];
  const rows = parts.map(([label, count, each]) => ({ label, count, each, points: count * each }));
  return { rows, total: rows.reduce((sum, r) => sum + r.points, 0) };
}
export function scoreFormulaText() {
  return "SCORE = floors×40 + kills×25 + elites×120 + bosses×400 + relics×60 + gold + HP×3 + breaks×15 + best chain×30 − turns×2";
}
