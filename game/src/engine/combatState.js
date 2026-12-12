// Combat setup: pick the foes for a node, shuffle the deck, deal the first hand.
import { shuffle, pick, sample } from "../core/rng.js";
import { ENEMIES_BY_ACT, bossesForAct } from "../data/enemies/allEnemies.js";
import { HERO } from "../data/hero.js";
import { ascensionHpMult } from "../data/ascensions.js";
import { relicStat } from "./relicHooks.js";
import { drawCards } from "./deckPiles.js";
import { addStatus } from "./statusEffects.js";

export function makeEnemy(run, def, elite = false) {
  const hpMult = ascensionHpMult(run.ascension) * (elite ? 1.5 : 1) * (0.82 + (run.act - 1) * 0.07);
  const hp = Math.round(def.hp * hpMult);
  // Hit amounts scale gently by act so early intents threaten without deleting
  // a fresh deck; the intent readout always shows the scaled, exact number.
  const hitScale = 0.65 + run.act * 0.06;
  const pattern = def.pattern.split(" ").map((tok) => {
    const m = tok.match(/^hit(\d+)(x\d+)?$/);
    return m ? `hit${Math.max(3, Math.round(Number(m[1]) * hitScale))}${m[2] ?? ""}` : tok;
  }).join(" ");
  return {
    ...def, pattern, hp, maxHp: hp, block: 0, status: {}, moveIdx: Math.floor(run.rng() * 3),
    elite, enraged: false, uid: Math.floor(run.rng() * 1e9),
  };
}
export function foesForNode(run, nodeType) {
  const pool = ENEMIES_BY_ACT[run.act - 1];
  if (nodeType === "boss") {
    const boss = pick(run.rng, bossesForAct(run.act));
    run.bossName = boss.name;
    const minions = sample(run.rng, pool, run.act >= 4 ? 2 : 1);
    return [makeEnemy(run, boss), ...minions.map((m) => makeEnemy(run, m))];
  }
  if (nodeType === "elite") return [makeEnemy(run, pick(run.rng, pool), true), makeEnemy(run, pick(run.rng, pool))];
  const roll = run.rng();
  const count = roll < (run.act >= 3 ? 0.16 : 0.06) ? 3 : roll < 0.48 ? 2 : 1;
  return sample(run.rng, pool, count).map((m) => makeEnemy(run, m));
}
export function startCombat(run, nodeType, presetFoes = null) {
  const combat = {
    nodeType,
    enemies: presetFoes ?? foesForNode(run, nodeType),
    drawPile: shuffle(run.rng, run.deck.map((c) => ({ ...c }))),
    hand: [], discard: [], exhaust: [],
    energy: 0, energyMax: HERO.baseEnergy + relicStat(run, "energyPerTurn"),
    block: relicStat(run, "startBlock"),
    status: {}, toll: relicStat(run, "startToll") + run.pendingToll,
    chain: { suit: null, count: run.pendingChain },
    turn: 0, powers: {}, log: [], floaters: [], callout: "", targetIdx: 0, pendingDraw: 0, over: false,
  };
  run.pendingToll = 0; run.pendingChain = 0;
  if (relicStat(run, "startMight")) addStatus(combat, "might", relicStat(run, "startMight"));
  if (run.pendingSapAll) { combat.enemies.forEach((e) => addStatus(e, "sap", run.pendingSapAll)); run.pendingSapAll = 0; }
  beginPlayerTurn(run, combat, true);
  return combat;
}
export function beginPlayerTurn(run, combat, first = false) {
  combat.turn += 1;
  run.stats.turns += 1;
  combat.energy = combat.energyMax;
  if (!first) combat.block = 0;
  if (combat.status.plating) combat.block += combat.status.plating;
  if (combat.status.regen) run.hp = Math.min(run.maxHp, run.hp + combat.status.regen);
  const drawN = HERO.baseDraw + relicStat(run, "drawPerTurn") + (combat.powers.powerDraw ? 1 : 0)
    + (first ? relicStat(run, "firstDraw") : 0);
  drawCards(run, combat, drawN);
  combat.chain = { suit: null, count: 0 };
  combat.log.push(`— Turn ${combat.turn}: draw ${drawN}, energy ${combat.energy}/${combat.energyMax} —`);
}
