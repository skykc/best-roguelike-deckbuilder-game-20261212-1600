// Rest sites: mend for 30% of max HP, or forge — remove a card from the deck
// forever. Both numbers printed before you commit.
export function restHealAmount(run) {
  return Math.round(run.maxHp * 0.3 * run.mods.restMul);
}

export function applyRest(game) {
  const amount = restHealAmount(game.run);
  const before = game.run.hp;
  game.run.hp = Math.min(game.run.maxHp, game.run.hp + amount);
  return game.run.hp - before;
}

export function forgeRemove(game, deckIndex) {
  if (deckIndex < 0 || deckIndex >= game.run.deck.length) return null;
  const [removed] = game.run.deck.splice(deckIndex, 1);
  return removed;
}
