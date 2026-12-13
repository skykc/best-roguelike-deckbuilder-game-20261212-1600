// Status effects with visible stacks: Burn and Poison tick for their stack
// count, Weak cuts damage by a quarter, Vulnerable adds half again.
export function freshStatus() {
  return { burn: 0, poison: 0, weak: 0, vuln: 0 };
}

export function applyStatus(target, kind, stacks) {
  if (!stacks) return 0;
  target.status[kind] = (target.status[kind] || 0) + stacks;
  return target.status[kind];
}

// Damage after Weak (attacker) and Vulnerable (defender), rounded down.
export function modifiedDamage(base, attackerStatus, defenderStatus) {
  let dmg = base;
  if (attackerStatus && attackerStatus.weak > 0) dmg = Math.floor(dmg * 0.75);
  if (defenderStatus && defenderStatus.vuln > 0) dmg = Math.floor(dmg * 1.5);
  return Math.max(0, dmg);
}

// End-of-turn tick for one combatant. Returns damage dealt by Burn+Poison.
// Burn halves after ticking; Poison loses one stack; Weak/Vuln decay by one.
export function tickStatus(combatant) {
  const s = combatant.status;
  let dmg = 0;
  if (s.burn > 0) { dmg += s.burn; s.burn = Math.floor(s.burn / 2); }
  if (s.poison > 0) { dmg += s.poison; s.poison -= 1; }
  if (s.weak > 0) s.weak -= 1;
  if (s.vuln > 0) s.vuln -= 1;
  return dmg;
}

export function statusChips(status) {
  const chips = [];
  if (status.burn > 0) chips.push({ label: `🔥 BURN ${status.burn}`, color: "#ff7a2f" });
  if (status.poison > 0) chips.push({ label: `☠ POISON ${status.poison}`, color: "#9be15d" });
  if (status.weak > 0) chips.push({ label: `▼ WEAK ${status.weak}`, color: "#b78bff" });
  if (status.vuln > 0) chips.push({ label: `◎ VULN ${status.vuln}`, color: "#ff5a4d" });
  return chips;
}
