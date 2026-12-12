// Best-score keeping in localStorage; the run itself is never saved mid-road.
const KEY = "emberledger-best";
export function loadBest() {
  try { return JSON.parse(localStorage.getItem(KEY)) ?? { score: 0, wins: 0, runs: 0 }; }
  catch { return { score: 0, wins: 0, runs: 0 }; }
}
export function recordRun(score, won) {
  const best = loadBest();
  best.runs += 1;
  if (won) best.wins += 1;
  best.score = Math.max(best.score, score);
  try { localStorage.setItem(KEY, JSON.stringify(best)); } catch { /* private mode */ }
  return best;
}
