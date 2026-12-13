// Enemy turn and turn cycle: status ticks, intents execute exactly as
// printed, Block resets, energy refills, a fresh hand is drawn.
import { currentIntent, advanceIntent } from "./enemyIntents.js";
import { modifiedDamage, applyStatus, tickStatus } from "./statusEffects.js";
import { discardHand, drawCards } from "./deckPiles.js";
import { resetChain } from "./chainCombo.js";
import { HERO } from "../data/hero.js";
import { heal } from "./runState.js";

export function hurtPlayer(game, base, attacker) {
  const combat = game.combat;
  const run = game.run;
  const dmg = modifiedDamage(base, attacker ? attacker.status : null, combat.playerStatus);
  const blocked = Math.min(combat.playerBlock, dmg);
  combat.playerBlock -= blocked;
  const dealt = dmg - blocked;
  run.hp -= dealt;
  if (dealt > 0) {
    combat.shake = Math.max(combat.shake, 6);
    game.addFloater(null, `-${dealt} HP`, "#ff5a4d");
    game.sound.hit();
  } else {
    game.addFloater(null, "BLOCKED", "#6fc3ff");
  }
  return dealt;
}

export function executeIntent(game, enemy) {
  const move = currentIntent(enemy);
  const combat = game.combat;
  if (move.kind === "attack") {
    const hits = move.hits || 1;
    for (let h = 0; h < hits; h++) {
      hurtPlayer(game, move.dmg + enemy.strength + game.run.mods.dmgBonus +
        (enemy.boss ? game.run.mods.bossDmgBonus : 0), enemy);
      if (game.run.hp <= 0) break;
    }
    if (move.heal) enemy.hp = Math.min(enemy.maxHp, enemy.hp + move.heal);
    game.log(`${enemy.name} attacks for ${move.dmg + enemy.strength}${hits > 1 ? `×${hits}` : ""}.`);
  } else if (move.kind === "block") {
    enemy.block += move.amt;
    game.log(`${enemy.name} gains ${move.amt} Block.`);
  } else if (move.kind === "buff") {
    enemy.strength += move.str;
    game.log(`${enemy.name} gains +${move.str} Strength (now ${enemy.strength}).`);
  } else if (move.kind === "debuff") {
    if (move.weak) applyStatus({ status: combat.playerStatus }, "weak", move.weak);
    if (move.vuln) applyStatus({ status: combat.playerStatus }, "vuln", move.vuln);
    game.log(`${enemy.name} curses you: ${move.weak ? `Weak ${move.weak}` : `Vulnerable ${move.vuln}`}.`);
  }
  advanceIntent(enemy);
}

export function endTurn(game) {
  const combat = game.combat;
  const run = game.run;
  if (!combat || combat.over) return;

  // Player status ticks first (burn/poison on the keeper), then foes act.
  const selfTick = tickStatus({ status: combat.playerStatus });
  if (selfTick > 0) { run.hp -= selfTick; game.log(`Your statuses tick for ${selfTick}.`); }

  for (const enemy of combat.enemies) {
    if (enemy.hp <= 0 || run.hp <= 0) continue;
    const tick = tickStatus(enemy);
    if (tick > 0) {
      enemy.hp -= tick;
      game.addFloater(enemy, `-${tick}`, "#9be15d");
      game.log(`${enemy.name} burns and festers for ${tick}.`);
      if (enemy.hp <= 0 && !enemy.counted) {
        enemy.counted = true;
        run.stats.kills += 1;
        if (enemy.elite) run.stats.elites += 1;
        if (enemy.boss) run.stats.bosses += 1;
        continue;
      }
    }
    enemy.block = 0;
    executeIntent(game, enemy);
  }

  game.afterAction();
  if (combat.over || run.hp <= 0) return;

  // New turn: reset Block, refill energy, draw a fresh hand, chain resets.
  combat.turn += 1;
  combat.playerBlock = combat.powers.blockPerTurn;
  combat.energy = combat.maxEnergy + combat.powers.energyPerTurn +
    (combat.totals.energyPerTurn && combat.turn % 3 === 0 ? 1 : 0);
  if (combat.powers.healPerTurn) heal(run, combat.powers.healPerTurn);
  if (combat.powers.poisonPerTurn) {
    for (const e of combat.enemies) if (e.hp > 0) applyStatus(e, "poison", combat.powers.poisonPerTurn);
  }
  discardHand(combat.piles);
  const extraDraw = combat.powers.drawPerTurn +
    (game.run.relics.includes("mirror-shard") && combat.turn % 2 === 0 ? 1 : 0);
  drawCards(run.rng, combat.piles, HERO.handSize + extraDraw);
  resetChain(combat.chain);
  game.log(`Turn ${combat.turn}. Energy ${combat.energy}/${combat.maxEnergy}.`);
  game.sound.ui();
}
