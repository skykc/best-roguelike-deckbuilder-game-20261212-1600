// After the fight: gold, a 1-of-3 card draft, and relics from elites and bosses.
import { sample, pick } from "../core/rng.js";
import { draftPool } from "../data/cards/allCards.js";
import { ALL_RELICS } from "../data/relics/allRelics.js";
import { POTIONS } from "../data/potions.js";
import { relicStat, unownedRelics } from "./relicHooks.js";
import { addGold, potionSlots } from "./runState.js";

export function rollDraft(run, nodeType) {
  const pool = draftPool();
  const weighted = [];
  for (const c of pool) {
    const w = c.rarity === "rare" ? (nodeType === "boss" ? 4 : 1) : c.rarity === "uncommon" ? 3 : 5;
    for (let i = 0; i < w; i++) weighted.push(c);
  }
  const chosen = [];
  while (chosen.length < 3) {
    const c = pick(run.rng, weighted);
    if (!chosen.includes(c)) chosen.push(c);
  }
  return chosen;
}
export function rollRelic(run, rarities) {
  const pool = unownedRelics(run, ALL_RELICS).filter((r) => rarities.includes(r.rarity));
  return pool.length ? pick(run.rng, pool) : null;
}
export function combatRewards(run, combat) {
  const baseGold = combat.enemies.reduce((s, e) => s + e.gold, 0);
  const gold = Math.round(baseGold * (1 + relicStat(run, "goldPct") / 100) * (0.9 + run.rng() * 0.3));
  addGold(run, gold);
  const heal = 3 + relicStat(run, "healAfterFight"); // the ledger mends a little after every toll
  if (heal) run.hp = Math.min(run.maxHp, run.hp + heal);
  let potion = null;
  if (run.rng() < 0.35 && run.potions.length < potionSlots(run, relicStat)) {
    potion = pick(run.rng, POTIONS).name ?? pick(run.rng, POTIONS)[0];
    run.potions.push(potion);
  }
  const relic = combat.nodeType === "boss" ? rollRelic(run, ["boss", "rare"])
    : combat.nodeType === "elite" ? rollRelic(run, ["uncommon", "rare", "common"]) : null;
  return { gold, heal, potion, relic, draft: rollDraft(run, combat.nodeType) };
}
export function treasureRewards(run) {
  const gold = 40 + Math.floor(run.rng() * 50) + run.act * 15;
  addGold(run, gold);
  return { gold, relic: rollRelic(run, ["common", "uncommon", "rare"]) };
}
export { sample };
