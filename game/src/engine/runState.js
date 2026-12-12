// One run down the Cinder Causeway: deck, relics, gold, map, and the ledger stats.
import { makeRng, pick } from "../core/rng.js";
import { HERO } from "../data/hero.js";
import { starterDeckNames, CARD_BY_NAME } from "../data/cards/allCards.js";
import { ACTS } from "../data/acts.js";
import { generateMap } from "./mapGen.js";

export function cardInstance(name, up = false) { return { name, up, def: CARD_BY_NAME.get(name) }; }
export function createRun(seed, ascension = 0) {
  const rng = makeRng(seed);
  const run = {
    seed, rng, ascension,
    act: 1, hp: HERO.maxHp, maxHp: HERO.maxHp,
    gold: ascension >= 6 ? 60 : HERO.startGold,
    deck: starterDeckNames().map((n) => cardInstance(n)),
    relics: ["Copper Toll Token"],
    potions: ["Ember Draught", "Salt Tonic"],
    removals: 0, nodeId: null, map: null, bossName: null,
    pendingToll: 0, pendingSapAll: 0, pendingChain: 0,
    stats: { floors: 0, kills: 0, elites: 0, bosses: 0, turns: 0, cardsPlayed: 0, chainsBroken: 0, maxChain: 0, goldEarned: 0 },
    log: [],
  };
  startAct(run, 1);
  return run;
}
export function startAct(run, act) {
  run.act = act;
  run.nodeId = null;
  run.map = generateMap(run.rng, ACTS[act - 1].rows);
}
export function potionSlots(run, relicStatFn) {
  return HERO.potionSlots + relicStatFn(run, "potionSlot") - (run.ascension >= 8 ? 1 : 0);
}
export function addGold(run, amount) {
  run.gold += amount;
  if (amount > 0) run.stats.goldEarned += amount;
}
export { pick };
