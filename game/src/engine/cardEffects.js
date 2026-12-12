// Resolving a played card: damage, Block, statuses, draw, Toll, powers.
import { addStatus, damageAfterStatuses } from "./statusEffects.js";
import { drawCards } from "./deckPiles.js";
import { relicStat } from "./relicHooks.js";

export function dealDamage(run, combat, enemy, base, sourceLabel) {
  if (!enemy || enemy.hp <= 0) return 0;
  const raw = damageAfterStatuses(base, combat, enemy);
  const blocked = Math.min(enemy.block, raw);
  enemy.block -= blocked;
  const dealt = raw - blocked;
  enemy.hp -= dealt;
  combat.floaters.push({ target: enemy.uid, text: dealt > 0 ? `-${dealt}` : "BLOCKED", cls: dealt > 0 ? "dmg" : "blocked" });
  combat.log.push(`${sourceLabel} hits ${enemy.name} for ${dealt}${blocked ? ` (${blocked} blocked)` : ""}.`);
  if (enemy.hp <= 0) {
    run.stats.kills += 1;
    if (enemy.elite) run.stats.elites += 1;
    if (enemy.boss) run.stats.bosses += 1;
    combat.log.push(`${enemy.name} pays its toll and falls.`);
    combat.floaters.push({ target: enemy.uid, text: "TOLLED!", cls: "kill" });
  } else if (enemy.boss && !enemy.enraged && enemy.hp <= enemy.maxHp / 2) {
    enemy.enraged = true;
    addStatus(enemy, "might", 3);
    combat.callout = `${enemy.name.toUpperCase()} ENRAGES +3 MIGHT`;
    combat.log.push(`${enemy.name} enrages below half HP: +3 Might.`);
  }
  return dealt;
}
export function hurtPlayer(run, combat, base, attacker, label) {
  const raw = damageAfterStatuses(base, attacker, combat);
  const blocked = Math.min(combat.block, raw);
  combat.block -= blocked;
  const dealt = raw - blocked;
  run.hp -= dealt;
  combat.floaters.push({ target: "hero", text: dealt > 0 ? `-${dealt}` : "BLOCKED", cls: dealt > 0 ? "hurt" : "blocked" });
  combat.log.push(`${label} hits Tessa for ${dealt}${blocked ? ` (${blocked} blocked)` : ""}.`);
  return dealt;
}
// extras: tokens like draw2, scorch3, aoe, exhaust, powerScorch, chainHit3...
export function applyCardEffects(run, combat, card, target, chainBonus) {
  const def = card.def;
  const up = card.up ? 3 : 0;
  const extras = def.extras;
  const num = (prefix) => {
    const tok = extras.find((e) => e.startsWith(prefix));
    return tok ? Number(tok.slice(prefix.length)) || 0 : 0;
  };
  const hits = num("hits") || 1;
  const chainHit = num("chainHit") * Math.max(0, combat.chain.count - 1);
  const aoe = extras.includes("aoe");
  if (def.dmg > 0 || chainHit > 0) {
    const base = def.dmg + up + chainBonus + chainHit;
    const targets = aoe ? combat.enemies.filter((e) => e.hp > 0) : [target];
    for (const t of targets) for (let h = 0; h < hits; h++) dealDamage(run, combat, t, base, def.name);
  }
  if (def.block > 0) {
    const gained = def.block + up + chainBonus + num("chainBlock") * Math.max(0, combat.chain.count - 1);
    combat.block += gained;
    combat.floaters.push({ target: "hero", text: `+${gained} 🛡`, cls: "block" });
    combat.log.push(`${def.name}: +${gained} Block.`);
  }
  const statusTargets = aoe || def.dmg === 0 ? combat.enemies.filter((e) => e.hp > 0) : [target];
  for (const kind of ["scorch", "rust", "sap"]) {
    const amt = num(kind);
    if (!amt) continue;
    const bonus = kind === "scorch" ? relicStat(run, "scorchBonus") + (combat.powers.powerScorch ? 2 : 0) : 0;
    statusTargets.forEach((t) => t && addStatus(t, kind, amt + bonus));
    combat.log.push(`${def.name}: ${amt + bonus} ${kind} applied.`);
  }
  for (const kind of ["might", "plating", "regen"]) {
    const amt = num(kind);
    if (amt) { addStatus(combat, kind, amt); combat.log.push(`${def.name}: +${amt} ${kind}.`); }
  }
  if (num("draw")) drawCards(run, combat, num("draw"));
  if (extras.includes("chainDraw")) drawCards(run, combat, Math.min(3, combat.chain.count));
  if (num("energy")) combat.energy += num("energy");
  if (num("toll")) combat.toll += num("toll");
  if (num("heal")) run.hp = Math.min(run.maxHp, run.hp + num("heal"));
  if (num("gold")) { run.gold += num("gold"); run.stats.goldEarned += num("gold"); }
  if (extras.includes("breakBank")) {
    const paid = combat.chain.count * 2;
    combat.toll += paid;
    combat.callout = `BANKED THE CHAIN +${paid} TOLL`;
    combat.chain = { suit: null, count: 0 };
  }
  for (const tok of extras) {
    if (tok.startsWith("power")) {
      combat.powers[tok] = (combat.powers[tok] || 0) + 1;
      combat.log.push(`${def.name} takes hold for the fight.`);
      if (tok === "powerOath") { combat.energyMax += 1; combat.energy += 1; }
      if (tok === "powerChainDraw") combat.powers.powerDraw = (combat.powers.powerDraw || 0) + 1;
    }
  }
}
