// Enemy intents: the exact move, with exact numbers, shown above every head.
import { damageAfterStatuses } from "./statusEffects.js";

export function parsePattern(pattern) {
  return pattern.split(" ").map((tok) => {
    const m = tok.match(/^([a-zA-Z]+)(\d+)?(?:x(\d+))?$/);
    return { kind: m[1], amount: Number(m[2] || 0), hits: Number(m[3] || 1) };
  });
}
export function currentIntent(enemy) {
  const moves = parsePattern(enemy.pattern);
  return moves[enemy.moveIdx % moves.length];
}
export function intentLabel(enemy, player) {
  const mv = currentIntent(enemy);
  if (mv.kind === "hit") {
    const per = damageAfterStatuses(mv.amount, enemy, player);
    return { icon: "⚔", text: mv.hits > 1 ? `${per}×${mv.hits}` : `${per}`, cls: "intent-attack", total: per * mv.hits };
  }
  if (mv.kind === "block") return { icon: "🛡", text: `+${mv.amount}`, cls: "intent-block", total: 0 };
  if (mv.kind === "buff") return { icon: "💪", text: `+${mv.amount} Might`, cls: "intent-buff", total: 0 };
  if (mv.kind === "goldSteal") return { icon: "🪙", text: "steals gold", cls: "intent-debuff", total: 0 };
  const icons = { scorch: "🔥", rust: "🟠", sap: "🌿" };
  const names = { scorch: "Scorch", rust: "Rust", sap: "Sap" };
  return { icon: icons[mv.kind] || "✦", text: `${mv.amount} ${names[mv.kind] || mv.kind}`, cls: "intent-debuff", total: 0 };
}
export function incomingDamage(combat, player) {
  return combat.enemies.filter((e) => e.hp > 0)
    .reduce((sum, e) => sum + intentLabel(e, player).total, 0);
}
