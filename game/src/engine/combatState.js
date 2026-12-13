// Combat state: foes with numbered intents, piles, energy, chain, Toll.
// A combat ends the run or feeds the draft — never anything in between.
import { pick, randInt } from "../core/rng.js";
import { foesOfAct } from "../data/enemies/allEnemies.js";
import { bossesOfAct } from "../data/enemies/bosses.js";
import { HERO } from "../data/hero.js";
import { makePiles, drawCards } from "./deckPiles.js";
import { freshChain } from "./chainCombo.js";
import { makeEnemyInstance } from "./enemyIntents.js";
import { relicTotals } from "./relicHooks.js";
import { ledgerLine } from "../data/commentary.js";

export function encounterFor(run, kind) {
  const rng = run.rng;
  if (kind === "boss") {
    const boss = run.act === 4 && rng() < 0.5
      ? bossesOfAct(4)[1]
      : pick(rng, bossesOfAct(run.act));
    const extra = boss.id === "boss-first-keeper" ? run.mods.finalBossHp : 0;
    return [makeEnemyInstance(boss, run.mods.hpMul, extra)];
  }
  if (kind === "elite") {
    return [makeEnemyInstance(pick(rng, foesOfAct(run.act, true)), run.mods.hpMul)];
  }
  const count = run.act >= 3 && rng() < 0.45 ? 2 : rng() < 0.3 ? 2 : 1;
  const foes = [];
  for (let i = 0; i < count; i++) {
    foes.push(makeEnemyInstance(pick(rng, foesOfAct(run.act, false)), run.mods.hpMul));
  }
  return foes;
}

export function startCombat(run, kind) {
  const totals = relicTotals(run.relics);
  const combat = {
    kind,
    enemies: encounterFor(run, kind),
    piles: makePiles(run.rng, run.deck),
    energy: HERO.baseEnergy + totals.maxEnergy,
    maxEnergy: HERO.baseEnergy + totals.maxEnergy,
    turn: 1,
    chain: freshChain(),
    toll: totals.startToll,
    playerBlock: totals.startBlock,
    playerStatus: { burn: 0, poison: 0, weak: 0, vuln: 0 },
    powers: {
      strength: totals.startStrength,
      energyPerTurn: 0, drawPerTurn: totals.drawPerTurn,
      blockPerTurn: 0, healPerTurn: 0, poisonPerTurn: 0, chainBonus: 0,
    },
    totals,
    log: [ledgerLine(run.rng)],
    callout: null,
    calloutUntil: 0,
    floaters: [],
    shake: 0,
    over: false,
    won: false,
    goldReward: 0,
  };
  drawCards(run.rng, combat.piles, HERO.handSize + totals.startDraw);
  return combat;
}

export function livingEnemies(combat) {
  return combat.enemies.filter((e) => e.hp > 0);
}

export function combatGoldReward(run, kind) {
  if (kind === "boss") return randInt(run.rng, 90, 120);
  if (kind === "elite") return randInt(run.rng, 55, 80);
  return randInt(run.rng, 18, 38);
}
