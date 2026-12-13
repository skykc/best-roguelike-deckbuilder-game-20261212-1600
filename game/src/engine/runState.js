// Run state: one keeper, one deck, four acts of branching rooms. Everything
// the HUD prints — HP, gold, deck size, relics, potions, score — lives here.
import { makeRng } from "../core/rng.js";
import { HERO } from "../data/hero.js";
import { STARTING_DECK_IDS } from "../data/cards/starterCards.js";
import { ascensionMods } from "../data/ascensions.js";
import { generateActMap } from "./mapGen.js";
import { relicTotals } from "./relicHooks.js";

export function newRun(seed, ascension = 0) {
  const rng = makeRng(seed);
  const mods = ascensionMods(ascension);
  const maxHp = HERO.maxHp - mods.hpPenalty;
  const run = {
    seed,
    rng,
    ascension,
    mods,
    act: 1,
    floorsTotal: 0,
    hp: maxHp,
    maxHp,
    gold: HERO.startGold - mods.goldPenalty,
    deck: [...STARTING_DECK_IDS],
    relics: [],
    potions: ["ember-draught", null, null],
    map: null,
    currentNodeId: null,
    removals: 0,
    stats: { kills: 0, elites: 0, bosses: 0, bestChain: 0, tollPaid: 0, cardsPlayed: 0 },
    finished: false,
    won: false,
  };
  run.map = generateActMap(rng, 1, mods);
  return run;
}

export function advanceAct(run) {
  run.act += 1;
  run.currentNodeId = null;
  run.map = generateActMap(run.rng, run.act, run.mods);
  // A breather between acts: heal 30% of max HP.
  run.hp = Math.min(run.maxHp, run.hp + Math.round(run.maxHp * 0.3));
}

export function gainRelic(run, relicId) {
  if (run.relics.includes(relicId)) return false;
  run.relics.push(relicId);
  const totals = relicTotals(run.relics);
  const targetMax = HERO.maxHp - run.mods.hpPenalty + totals.maxHp;
  if (targetMax > run.maxHp) {
    run.hp += targetMax - run.maxHp;
    run.maxHp = targetMax;
  }
  return true;
}

export function gainPotion(run, potionId) {
  const slot = run.potions.indexOf(null);
  if (slot === -1) return false;
  run.potions[slot] = potionId;
  return true;
}

export function heal(run, amount) {
  const before = run.hp;
  run.hp = Math.min(run.maxHp, run.hp + amount);
  return run.hp - before;
}
