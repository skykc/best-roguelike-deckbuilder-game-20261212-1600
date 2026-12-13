// Drinking a potion mid-combat: damage, status, healing, draw, energy —
// resolved instantly, slot emptied, number floated where it lands.
import { potionById } from "../data/potions.js";
import { damageEnemy } from "./cardEffects.js";
import { applyStatus } from "./statusEffects.js";
import { drawCards } from "./deckPiles.js";
import { heal } from "./runState.js";

export function drinkPotion(game, slot) {
  const run = game.run;
  const combat = game.combat;
  const potionId = run.potions[slot];
  if (!potionId || !combat || combat.over) return false;
  const potion = potionById(potionId);
  const living = combat.enemies.filter((e) => e.hp > 0);
  const first = living[0];

  switch (potion.effect) {
    case "damage": if (first) damageEnemy(game, first, potion.value, potion.name); break;
    case "damageAll": for (const e of living) damageEnemy(game, e, potion.value, potion.name); break;
    case "poison": if (first) applyStatus(first, "poison", potion.value); break;
    case "burn": if (first) applyStatus(first, "burn", potion.value); break;
    case "weakAll": for (const e of living) applyStatus(e, "weak", potion.value); break;
    case "vulnAll": for (const e of living) applyStatus(e, "vuln", potion.value); break;
    case "heal": heal(run, potion.value); break;
    case "draw": drawCards(run.rng, combat.piles, potion.value); break;
    case "energy": combat.energy += potion.value; break;
    case "block": combat.playerBlock += potion.value; break;
    case "strength": combat.powers.strength += potion.value; break;
    case "toll": combat.toll += potion.value; break;
    case "drawEnergy": drawCards(run.rng, combat.piles, potion.value); combat.energy += 1; break;
    case "blockHeal": combat.playerBlock += potion.value; heal(run, 8); break;
    case "fullReset": heal(run, 12); drawCards(run.rng, combat.piles, 2); combat.energy += 1; break;
    default: break;
  }
  run.potions[slot] = null;
  game.callout(`${potion.name.toUpperCase()} — ${potion.text.toUpperCase()}`);
  game.sound.ui();
  game.afterAction();
  return true;
}
