// Run end: the final ledger, score formula, deck and relics in full.
import { scoreBreakdown, scoreFormulaText } from "../engine/scoreRun.js";
import { relicListHtml } from "./relicBar.js";
import { SUITS } from "../data/hero.js";

function deckSummaryHtml(run) {
  const bySuit = {};
  for (const card of run.deck) bySuit[card.def.suit] = (bySuit[card.def.suit] || 0) + 1;
  const suits = Object.entries(bySuit)
    .map(([suit, n]) => `<span style="color:${SUITS[suit].color}">${SUITS[suit].icon} ${suit} ×${n}</span>`).join(" · ");
  const best = [...run.deck].sort((a, b) => (b.def.dmg + b.def.block) - (a.def.dmg + a.def.block)).slice(0, 5)
    .map((c) => `${c.name}${c.up ? "+" : ""}`).join(" · ");
  return `<div class="deck-summary">🂠 FINAL DECK — ${run.deck.length} CARDS (${run.deck.filter((c) => c.up).length} upgraded)<br>
    ${suits}<br><small>Strongest pages: ${best}</small></div>`;
}

export function victoryHtml(run, won) {
  const { rows, total } = scoreBreakdown(run);
  const table = rows.map((r) =>
    `<tr><td>${r.label}</td><td>${r.count}</td><td>× ${r.each}</td><td class="score-points">${r.points}</td></tr>`).join("");
  return `<section class="victory-screen">
    <h2>${won ? "🏆 THE NINTH TOLL IS PAID IN FULL" : "💀 THE ROAD COLLECTS TESSA QUILL"}</h2>
    <p class="screen-sub">${won
      ? "Four acts, twelve gates, one ledger balanced. Tessa stamps the last receipt and walks home free."
      : `Fell in Act ${run.act} with ${run.deck.length} cards and ${run.relics.length} relics. The causeway keeps the change.`}</p>
    <div class="victory-cols">
      <div class="score-box"><div class="score-total">★ ${total}</div>
        <table class="score-table">${table}</table>
        <div class="score-formula">${scoreFormulaText()}</div>
        <div class="run-facts">Cards played ${run.stats.cardsPlayed} · turns ${run.stats.turns} · longest chain ×${run.stats.maxChain} · gold earned 🪙 ${run.stats.goldEarned}</div>
      </div>
      <div class="relic-collection"><h3>RELICS CARRIED (${run.relics.length})</h3>${relicListHtml(run)}</div>
    </div>
    ${deckSummaryHtml(run)}
    <button class="skip-btn big-btn" data-action="new-run">▶ New run down the causeway</button>
  </section>`;
}
