// Deterministic staged states for screenshots (?shot=cover|combat|map|victory).
// The cover is the Act 4 boss at 95% of the run: phase two, chain lit, toll
// paid, hand full — the whole deckbuilder in one frame.
import { newRun, gainRelic } from "../engine/runState.js";
import { startCombat } from "../engine/combatState.js";
import { makeEnemyInstance } from "../engine/enemyIntents.js";
import { enemyById } from "../data/enemies/allEnemies.js";
import { generateActMap } from "../engine/mapGen.js";
import { makeRng } from "./rng.js";

const COVER_DECK = [
  "keepers-strike", "ember-strike", "cinder-lash", "furnace-swing", "searing-brand",
  "ledger-of-flame", "inferno-entry", "ink-stab", "venom-verse", "final-redaction",
  "salt-wall", "pillar-of-salt", "the-salt-tax", "glass-shard", "prism-cut",
  "hall-of-mirrors", "toll-of-ashes", "the-final-toll", "heart-of-the-furnace",
  "written-in-fire", "read-ahead", "ashen-guard", "mirror-ward", "keepers-ward",
];
const COVER_RELICS = [
  "crown-of-the-tollgate", "ember-crown", "chain-of-office", "toll-bell",
  "prism-pendant", "salt-shaker", "ink-bottle", "keepers-lantern", "glass-heart",
];

function stagedRun(seed, act, floorsTotal) {
  const run = newRun(seed, 0);
  run.act = act;
  run.floorsTotal = floorsTotal;
  run.map = generateActMap(makeRng(seed + act * 977), act, run.mods);
  // Stand on the boss node of the act map.
  const bossNode = run.map.byFloor[9][0];
  bossNode.visited = true;
  run.currentNodeId = bossNode.id;
  markPath(run, 9);
  return run;
}

function markPath(run, upToFloor) {
  let current = run.map.byFloor[0][1] || run.map.byFloor[0][0];
  current.visited = true;
  for (let f = 1; f < upToFloor; f++) {
    const nextId = current.next[0];
    const next = run.map.nodes.find((n) => n.id === nextId);
    if (!next) break;
    next.visited = true;
    current = next;
  }
  return current;
}

export function shotCover(seed) {
  const run = stagedRun(seed, 4, 38);
  run.deck = [...COVER_DECK];
  run.maxHp = 96;
  run.hp = 54;
  run.gold = 412;
  run.potions = ["ember-draught", "salt-tonic", "glass-elixir"];
  for (const id of COVER_RELICS) gainRelic(run, id);
  run.maxHp = 96; // relic maxHp already staged into the 96
  run.hp = 54;
  run.stats = { kills: 47, elites: 5, bosses: 7, bestChain: 6, tollPaid: 9, cardsPlayed: 213 };

  const combat = startCombat(run, "boss");
  const boss = makeEnemyInstance(enemyById("boss-first-keeper"), 1);
  boss.hp = 187;
  boss.phase = 2;
  boss.strength = 2;
  boss.block = 18;
  boss.moveIndex = 0; // attack 26, phase two adds a hit: ⚔ 28×2
  boss.status = { burn: 8, poison: 6, weak: 0, vuln: 2 };
  combat.enemies = [boss];
  combat.energy = 2;
  combat.maxEnergy = 4;
  combat.turn = 7;
  combat.playerBlock = 24;
  combat.playerStatus = { burn: 0, poison: 0, weak: 1, vuln: 0 };
  combat.chain = { suit: "ember", count: 3 };
  combat.toll = 5;
  combat.powers.strength = 3;
  combat.piles.hand = [
    "searing-brand", "ledger-of-flame", "cinder-lash", "toll-of-ashes",
    "salt-wall", "prism-cut", "inferno-entry",
  ];
  combat.piles.drawPile = run.deck.slice(0, 9);
  combat.piles.discardPile = run.deck.slice(9, 15);
  combat.piles.exhaustPile = ["kindling-pact", "inkwell-pact"];
  combat.log = [
    "Turn 7. PHASE 2: the ledger opens.",
    "Ledger of Flame (chain +8). Burn 8.",
    "Toll of Ashes: −3 HP, written down.",
  ];
  return { run, combat, screen: "combat" };
}

export function shotCombat(seed) {
  const run = stagedRun(seed, 2, 14);
  run.deck = [...COVER_DECK.slice(0, 18)];
  run.maxHp = 80;
  run.hp = 61;
  run.gold = 187;
  run.potions = ["ink-vial", "toll-oil", null];
  for (const id of ["ember-pocketwatch", "poison-quill", "toll-receipt", "prism-pendant"]) gainRelic(run, id);
  run.maxHp = 80;
  run.hp = 61;
  run.stats = { kills: 16, elites: 1, bosses: 1, bestChain: 4, tollPaid: 4, cardsPlayed: 74 };
  // Stand on a floor-4 elite node for the progress rail.
  const eliteNode = run.map.byFloor[3][0];
  eliteNode.kind = "elite";
  eliteNode.visited = true;
  run.currentNodeId = eliteNode.id;

  const combat = startCombat(run, "elite");
  const elite = makeEnemyInstance(enemyById("the-weighmaster"), 1);
  elite.hp = 68;
  elite.block = 12;
  elite.strength = 3;
  elite.moveIndex = 2; // attack 10×2 (+3 STR = 13×2)
  elite.status = { burn: 0, poison: 7, weak: 1, vuln: 0 };
  const eel = makeEnemyInstance(enemyById("brine-eel"), 1);
  eel.hp = 31;
  eel.moveIndex = 0; // attack 9
  eel.status = { burn: 3, poison: 0, weak: 0, vuln: 2 };
  combat.enemies = [elite, eel];
  combat.energy = 1;
  combat.maxEnergy = 3;
  combat.turn = 4;
  combat.playerBlock = 11;
  combat.chain = { suit: "ink", count: 2 };
  combat.toll = 3;
  combat.piles.hand = ["venom-verse", "ink-stab", "salt-wall", "ember-strike", "read-ahead"];
  combat.piles.drawPile = run.deck.slice(0, 7);
  combat.piles.discardPile = run.deck.slice(7, 12);
  combat.piles.exhaustPile = ["footnote"];
  combat.log = [
    "Turn 4. The Weighmaster prices you.",
    "Venom Verse: Poison 7 keeps writing.",
    "Ink Stab (chain +3). Noted.",
  ];
  return { run, combat, screen: "combat" };
}

export function shotMap(seed) {
  const run = newRun(seed, 0);
  run.act = 3;
  run.floorsTotal = 26;
  run.map = generateActMap(makeRng(seed + 3 * 977), 3, run.mods);
  run.deck = [...COVER_DECK.slice(0, 21)];
  run.maxHp = 88;
  run.hp = 66;
  run.gold = 264;
  run.potions = ["salt-tonic", "cinder-bomb", null];
  for (const id of ["inkdark-crown", "venom-ledger", "mirror-shard", "warm-stone", "brass-key", "chain-of-office"]) gainRelic(run, id);
  run.maxHp = 88;
  run.hp = 66;
  run.stats = { kills: 29, elites: 3, bosses: 2, bestChain: 5, tollPaid: 6, cardsPlayed: 131 };
  const standing = markPath(run, 6);
  run.currentNodeId = standing.id;
  return { run, combat: null, screen: "map" };
}

export function shotVictory(seed) {
  const run = stagedRun(seed, 4, 40);
  run.deck = [...COVER_DECK, "crown-of-cinders", "the-glass-blade"];
  run.maxHp = 104;
  run.hp = 41;
  run.gold = 388;
  run.potions = ["keepers-reserve", null, "the-last-sip"];
  for (const id of [...COVER_RELICS, "saltmarket-charter", "inkdark-crown"]) gainRelic(run, id);
  run.maxHp = 104;
  run.hp = 41;
  run.stats = { kills: 52, elites: 6, bosses: 8, bestChain: 7, tollPaid: 14, cardsPlayed: 246 };
  run.won = true;
  run.finished = true;
  return { run, combat: null, screen: "victory" };
}

export function shotState(name, seed) {
  if (name === "cover") return shotCover(seed);
  if (name === "combat") return shotCombat(seed);
  if (name === "map") return shotMap(seed);
  if (name === "victory") return shotVictory(seed);
  return null;
}
