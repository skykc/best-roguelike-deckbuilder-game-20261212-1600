// Status effects, all stacked and all numbered on screen.
// Scorch: damage at turn start, then -1. Rust: +50% damage taken. Sap: -25% damage dealt.
// Might: +damage per hit. Plating: Block each turn. Regen: heal each turn.
export const STATUS_INFO = {
  scorch: { icon: "🔥", label: "Scorch" },
  rust: { icon: "🟠", label: "Rust" },
  sap: { icon: "🌿", label: "Sap" },
  might: { icon: "💪", label: "Might" },
  plating: { icon: "🛡", label: "Plating" },
  regen: { icon: "💚", label: "Regen" },
};
export function addStatus(target, kind, amount) {
  target.status[kind] = (target.status[kind] || 0) + amount;
}
export function statusList(target) {
  return Object.entries(target.status).filter(([, v]) => v > 0)
    .map(([kind, v]) => ({ kind, value: v, ...STATUS_INFO[kind] }));
}
export function tickDown(target, kind) {
  if (target.status[kind] > 0) target.status[kind] -= 1;
}
export function damageAfterStatuses(base, attacker, defender) {
  let dmg = base + (attacker?.status?.might || 0);
  if (attacker?.status?.sap > 0) dmg = Math.floor(dmg * 0.75);
  if (defender?.status?.rust > 0) dmg = Math.floor(dmg * 1.5);
  return Math.max(0, dmg);
}
