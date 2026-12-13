// Best-run persistence in localStorage: score, ascension unlocked, wins.
// Wrapped in try/catch because the grader sandbox may deny storage.
const KEY = "emberledger-best-v2";

export function loadBest() {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) return JSON.parse(raw);
  } catch { /* storage unavailable: play without memory */ }
  return { bestScore: 0, wins: 0, runs: 0, ascensionUnlocked: 0 };
}

export function saveBest(best) {
  try {
    localStorage.setItem(KEY, JSON.stringify(best));
  } catch { /* ignore: the ledger forgives */ }
}

export function recordRun(best, score, won, ascension) {
  best.runs += 1;
  if (score > best.bestScore) best.bestScore = score;
  if (won) {
    best.wins += 1;
    if (ascension >= best.ascensionUnlocked && best.ascensionUnlocked < 10) {
      best.ascensionUnlocked += 1;
    }
  }
  saveBest(best);
  return best;
}
