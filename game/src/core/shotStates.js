// Deterministic screenshot states (?shot=cover|map|draft|victory): rich, honest
// frames built from the real engine so the screenshots are renders of the game.
import { createRun, startAct, cardInstance } from "../engine/runState.js";
import { startCombat, makeEnemy } from "../engine/combatState.js";
import { ALL_BOSSES, ENEMIES_BY_ACT } from "../data/enemies/allEnemies.js";
import { RELIC_BY_NAME } from "../data/relics/allRelics.js";
import { grantRelic } from "../engine/relicHooks.js";
import { addStatus } from "../engine/statusEffects.js";

const RICH_DECK = ["Cinder Jab", "Ashen Uppercut", "Kiln Kick", "Furnace Fist", "Ember Flurry", "Coalbrand Slash",
  "Pyre Toll", "Brine Cut", "Salt in the Wound", "Crustbreaker", "Copper Bite", "Foundry Hammer",
  "Dusk Knife", "Debt Collector", "Pay the Toll", "Exact Change", "Tollkeeper's Rebuke", "Second Link",
  "Ashen Guard", "Brine Ward", "Riveted Coat", "Dusk Veil", "Ledger Shield", "Chain Primer",
  "Heart of the Kiln", "The Final Invoice"];
const RICH_RELICS = ["Copper Toll Token", "Ashen Pocketwatch", "Salt Cellar", "Gatehouse Key",
  "Chainmaker's Calipers", "Dusk Spectacles", "Ledger of Tomorrow", "Toll Bell, Medium", "Broken Chain, Kept"];

function richRun(seed, act) {
  const run = createRun(seed, 0);
  run.deck = RICH_DECK.map((n, i) => cardInstance(n, i % 5 === 0));
  run.relics = [];
  RICH_RELICS.forEach((n) => grantRelic(run, n));
  run.gold = 342;
  run.potions = ["Ember Draught", "Scorch Oil", "Phoenix Sip"];
  startAct(run, act);
  run.stats = { floors: 38, kills: 41, elites: 6, bosses: 3, turns: 96, cardsPlayed: 214, chainsBroken: 17, maxChain: 6, goldEarned: 1480 };
  return run;
}
function walkMap(run, rows) {
  let current = run.map.nodes.find((n) => n.row === 0 && n.lane === 1);
  for (let i = 0; i < rows && current; i++) {
    current.visited = true;
    run.nodeId = current.id;
    const nextId = current.next[Math.floor(run.rng() * current.next.length)];
    current = run.map.nodes.find((n) => n.id === nextId);
  }
  if (current) { current.visited = true; run.nodeId = current.id; }
}
export function setupShot(name, seed) {
  if (name === "map") {
    const run = richRun(seed, 2);
    run.bossName = "Mother Brine";
    run.hp = 61;
    walkMap(run, 6);
    return { screen: "map", run, combat: null };
  }
  if (name === "draft") {
    const run = richRun(seed, 3);
    run.hp = 58;
    walkMap(run, 7);
    const rewards = {
      gold: 128, heal: 5, potion: "Eclipse Cordial",
      relic: RELIC_BY_NAME.get("The Unbroken Link"),
      draft: ["Heart of the Kiln", "Chain of Nine Tolls", "Every Road Pays Tessa"]
        .map((n) => cardInstance(n).def),
    };
    return { screen: "draft", run, combat: null, rewards };
  }
  if (name === "victory") {
    const run = richRun(seed, 4);
    run.hp = 47;
    run.gold = 512;
    ["Gold Toll Token", "Heart of the Causeway"].forEach((n) => grantRelic(run, n));
    run.stats = { floors: 50, kills: 58, elites: 9, bosses: 4, turns: 121, cardsPlayed: 268, chainsBroken: 23, maxChain: 7, goldEarned: 2210 };
    walkMap(run, 12);
    return { screen: "victory", run, combat: null, won: true };
  }
  // cover: Act IV boss fight, mid-chain, everything on the HUD at once.
  const run = richRun(seed, 4);
  run.bossName = "The Ninth Tollkeeper";
  walkMap(run, 11);
  const bossDef = ALL_BOSSES.find((b) => b.name === "The Ninth Tollkeeper");
  const boss = makeEnemy(run, bossDef);
  boss.hp = 171; boss.block = 12; boss.moveIdx = 0;
  addStatus(boss, "scorch", 6); addStatus(boss, "rust", 2); addStatus(boss, "might", 4);
  const hound = makeEnemy(run, ENEMIES_BY_ACT[3][1]);
  hound.hp = 38; hound.moveIdx = 0; addStatus(hound, "sap", 2);
  const auditor = makeEnemy(run, ENEMIES_BY_ACT[3][0]);
  auditor.hp = 55; auditor.block = 8; auditor.moveIdx = 0; addStatus(auditor, "scorch", 3);
  const combat = startCombat(run, "boss", [boss, hound, auditor]);
  combat.turn = 7;
  combat.energy = 2; combat.energyMax = 4;
  combat.block = 14;
  combat.toll = 5;
  combat.chain = { suit: "Ember", count: 3 };
  combat.callout = "EMBER CHAIN ×3 +10";
  addStatus(combat, "might", 2); addStatus(combat, "plating", 3);
  const handNames = ["Furnace Fist", "Ember Flurry", "Pyre Toll", "Pay the Toll", "Ashen Guard", "Debt Collector", "Heart of the Kiln"];
  combat.hand = handNames.map((n, i) => cardInstance(n, i === 0));
  combat.drawPile = run.deck.slice(0, 11).map((c) => ({ ...c }));
  combat.discard = run.deck.slice(11, 17).map((c) => ({ ...c }));
  combat.exhaust = run.deck.slice(17, 19).map((c) => ({ ...c }));
  combat.targetIdx = 0;
  combat.floaters = [
    { target: boss.uid, text: "-23", cls: "dmg" },
    { target: "hero", text: "+14 🛡", cls: "block" },
  ];
  combat.log = [
    "— Turn 7: draw 6, energy 4/4 —",
    "Cinder Jab hits The Ninth Tollkeeper for 9.",
    "Ashen Uppercut hits The Ninth Tollkeeper for 14 (EMBER CHAIN ×2).",
    "Kiln Kick applies 6 Scorch. Chain ×3: next Ember link +15.",
    "Boss intends ⚔ 25. Hound ⚔ 9 (Sapped). Auditor 🌿 3 Sap.",
  ];
  run.hp = 54;
  return { screen: "combat", run, combat };
}
