// The enemy turn: Scorch ticks, intents land exactly as advertised, statuses fade.
import { currentIntent } from "./enemyIntents.js";
import { addStatus, tickDown } from "./statusEffects.js";
import { hurtPlayer } from "./cardEffects.js";
import { discardHand } from "./deckPiles.js";
import { beginPlayerTurn } from "./combatState.js";

export function endPlayerTurn(run, combat) {
  discardHand(combat);
  // powers that tick at end of Tessa's turn
  if (combat.powers.powerSap) combat.enemies.forEach((e) => e.hp > 0 && addStatus(e, "sap", 1));
  if (combat.powers.powerRust) combat.enemies.forEach((e) => e.hp > 0 && addStatus(e, "rust", 1));
  if (combat.powers.powerRegen) run.hp = Math.min(run.maxHp, run.hp + 2);
  if (combat.powers.powerMight) addStatus(combat, "might", 1);
  if (combat.powers.powerPlating) addStatus(combat, "plating", 1);
  for (const enemy of combat.enemies) {
    if (enemy.hp <= 0) continue;
    if (enemy.status.scorch > 0) {
      const burn = enemy.status.scorch;
      enemy.hp -= burn;
      combat.floaters.push({ target: enemy.uid, text: `🔥-${burn}`, cls: "dmg" });
      combat.log.push(`Scorch burns ${enemy.name} for ${burn}.`);
      tickDown(enemy, "scorch");
      if (enemy.hp <= 0) { run.stats.kills += 1; if (enemy.boss) run.stats.bosses += 1; if (enemy.elite) run.stats.elites += 1; continue; }
    }
    enemy.block = 0;
    const mv = currentIntent(enemy);
    enemy.moveIdx += 1;
    if (mv.kind === "hit") {
      for (let h = 0; h < mv.hits; h++) hurtPlayer(run, combat, mv.amount, enemy, enemy.name);
      if (combat.status.plating) {
        enemy.hp -= combat.status.plating;
        combat.floaters.push({ target: enemy.uid, text: `🛡-${combat.status.plating}`, cls: "dmg" });
      }
    } else if (mv.kind === "block") {
      enemy.block += mv.amount;
      combat.log.push(`${enemy.name} gains ${mv.amount} Block.`);
    } else if (mv.kind === "buff") {
      addStatus(enemy, "might", mv.amount);
      combat.log.push(`${enemy.name} gains ${mv.amount} Might.`);
    } else if (mv.kind === "goldSteal") {
      const stolen = Math.min(run.gold, 15);
      run.gold -= stolen;
      combat.floaters.push({ target: "hero", text: `-${stolen} 🪙`, cls: "hurt" });
      combat.log.push(`${enemy.name} steals ${stolen} gold.`);
    } else {
      addStatus(combat, mv.kind, mv.amount);
      combat.log.push(`${enemy.name} applies ${mv.amount} ${mv.kind} to Tessa.`);
    }
    tickDown(enemy, "rust"); tickDown(enemy, "sap");
    if (run.hp <= 0) break;
  }
  tickDown(combat, "rust"); tickDown(combat, "sap");
  if (combat.enemies.every((e) => e.hp <= 0)) { combat.over = true; return "won"; }
  if (run.hp <= 0) { combat.over = true; return "lost"; }
  beginPlayerTurn(run, combat);
  return "continue";
}
