// Card effect resolution: damage with chain bonus, status stacks with relic
// bonuses, Block, draw, energy, healing, toll — every number accounted.
import { modifiedDamage, applyStatus } from "./statusEffects.js";
import { drawCards } from "./deckPiles.js";
import { checkBossPhase } from "./enemyIntents.js";
import { heal } from "./runState.js";

export function damageEnemy(game, enemy, base, sourceLabel) {
  const combat = game.combat;
  const dmg = modifiedDamage(base, combat.playerStatus, enemy.status);
  const blocked = Math.min(enemy.block, dmg);
  enemy.block -= blocked;
  const dealt = dmg - blocked;
  enemy.hp -= dealt;
  enemy.flash = 1;
  game.addFloater(enemy, dealt > 0 ? `-${dealt}` : "BLOCKED", dealt > 0 ? "#ffe08a" : "#6fc3ff");
  if (enemy.hp <= 0 && !enemy.counted) {
    enemy.counted = true;
    game.run.stats.kills += 1;
    if (enemy.elite) game.run.stats.elites += 1;
    if (enemy.boss) game.run.stats.bosses += 1;
    game.log(`${enemy.name} is written out of the ledger.`);
  }
  if (checkBossPhase(enemy)) {
    game.callout("PHASE 2 — THE LEDGER OPENS!");
    game.log(`${enemy.name} opens the ledger: +3 STR, +30 Block, every attack hits twice.`);
    combat.shake = 10;
  }
  return dealt;
}

export function applyCardEffects(game, card, target, chainBonus) {
  const run = game.run;
  const combat = game.combat;
  const totals = combat.totals;
  const targets = card.all
    ? combat.enemies.filter((e) => e.hp > 0)
    : target ? [target] : [];

  if (card.dmg) {
    const hits = card.hits || 1;
    for (const enemy of targets) {
      for (let h = 0; h < hits; h++) {
        if (enemy.hp <= 0) break;
        damageEnemy(game, enemy, card.dmg + combat.powers.strength + chainBonus, card.name);
      }
    }
  }
  for (const enemy of targets) {
    if (enemy.hp <= 0) continue;
    if (card.burn) applyStatus(enemy, "burn", card.burn + totals.burnBonus);
    if (card.poison) applyStatus(enemy, "poison", card.poison + totals.poisonBonus);
    if (card.weak) applyStatus(enemy, "weak", card.weak + totals.weakBonus);
    if (card.vuln) applyStatus(enemy, "vuln", card.vuln + totals.weakBonus);
  }
  if (card.block) {
    const gained = card.block + totals.blockBonus + chainBonus;
    combat.playerBlock += gained;
    game.addFloater(null, `🛡 +${gained}`, "#6fc3ff");
  }
  if (card.draw) drawCards(run.rng, combat.piles, card.draw);
  if (card.energy) combat.energy += card.energy;
  if (card.heal) {
    const healed = heal(run, card.heal);
    if (healed > 0) game.addFloater(null, `+${healed} HP`, "#9be15d");
  }
  if (card.type === "power") {
    if (card.str) combat.powers.strength += card.str;
    if (card.energyPerTurn) combat.powers.energyPerTurn += card.energyPerTurn;
    if (card.drawPerTurn) combat.powers.drawPerTurn += card.drawPerTurn;
    if (card.blockPerTurn) combat.powers.blockPerTurn += card.blockPerTurn;
    if (card.healPerTurn) combat.powers.healPerTurn += card.healPerTurn;
    if (card.poisonPerTurn) combat.powers.poisonPerTurn += card.poisonPerTurn;
    if (card.chainBonus) combat.powers.chainBonus += card.chainBonus;
    if (card.weak || card.vuln) { /* already applied above */ }
    game.callout(`${card.name.toUpperCase()} — POWER ACTIVE`);
  } else if (card.str) {
    combat.powers.strength += card.str;
  }
}
