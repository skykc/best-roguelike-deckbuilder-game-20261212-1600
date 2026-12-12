// Drinking a potion mid-fight; every effect is a number on the HUD.
import { POTIONS } from "../data/potions.js";
import { addStatus } from "./statusEffects.js";
import { drawCards } from "./deckPiles.js";
import { dealDamage } from "./cardEffects.js";

export function potionByName(name) {
  const p = POTIONS.find((x) => x[0] === name);
  return p ? { name: p[0], icon: p[1], desc: p[2], code: p[3], price: p[4] } : null;
}
export function drinkPotion(run, combat, index) {
  const name = run.potions[index];
  if (!name || !combat || combat.over) return null;
  const potion = potionByName(name);
  run.potions.splice(index, 1);
  const all = combat.enemies.filter((e) => e.hp > 0);
  const fx = {
    energy2: () => { combat.energy += 2; },
    heal12: () => { run.hp = Math.min(run.maxHp, run.hp + 12); },
    heal20: () => { run.hp = Math.min(run.maxHp, run.hp + 20); },
    block14: () => { combat.block += 14; },
    draw3: () => drawCards(run, combat, 3),
    toll4: () => { combat.toll += 4; },
    scorchAll6: () => all.forEach((e) => addStatus(e, "scorch", 6)),
    rustAll3: () => all.forEach((e) => addStatus(e, "rust", 3)),
    sapAll3: () => all.forEach((e) => addStatus(e, "sap", 3)),
    might2: () => addStatus(combat, "might", 2),
    chainPlus2: () => { combat.chain.count += 2; },
    blockEnergy: () => { combat.block += 20; combat.energy += 1; },
    drawToll: () => { drawCards(run, combat, 2); combat.toll += 2; },
    antidote: () => { combat.status.sap = 0; combat.status.rust = 0; run.hp = Math.min(run.maxHp, run.hp + 6); },
    regen3: () => addStatus(combat, "regen", 3),
    plating4: () => addStatus(combat, "plating", 4),
    damageAll18: () => all.forEach((e) => dealDamage(run, combat, e, 18, potion.name)),
    ninthSip: () => { combat.energy += 1; drawCards(run, combat, 2); combat.toll += 2; },
  };
  fx[potion.code]?.();
  combat.log.push(`Tessa drinks ${potion.name}: ${potion.desc}`);
  combat.callout = `${potion.icon} ${potion.name.toUpperCase()}`;
  if (combat.enemies.every((e) => e.hp <= 0)) combat.over = true;
  return potion;
}
