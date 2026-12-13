// Enemy intents: each foe cycles its move list; the next move is always
// shown, numbered, above its head. The First Keeper's phase two adds a hit.
export function currentIntent(enemy) {
  const move = enemy.moves[enemy.moveIndex % enemy.moves.length];
  if (enemy.phase === 2 && move.kind === "attack") {
    return { ...move, hits: (move.hits || 1) + 1 };
  }
  return move;
}

export function advanceIntent(enemy) {
  enemy.moveIndex += 1;
  return currentIntent(enemy);
}

// Phase check for two-phase bosses: at half HP the ledger opens.
export function checkBossPhase(enemy) {
  if (enemy.twoPhase && enemy.phase === 1 && enemy.hp <= enemy.maxHp / 2) {
    enemy.phase = 2;
    enemy.strength += 3;
    enemy.block += 30;
    return true;
  }
  return false;
}

export function makeEnemyInstance(def, hpMul = 1, extraHp = 0) {
  const maxHp = Math.round(def.hp * hpMul) + extraHp;
  return {
    ...def,
    maxHp,
    hp: maxHp,
    block: 0,
    strength: 0,
    status: { burn: 0, poison: 0, weak: 0, vuln: 0 },
    moveIndex: 0,
    phase: 1,
    flash: 0,
  };
}
