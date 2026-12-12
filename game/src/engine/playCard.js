// Playing a card from hand: pay energy, advance the chain, resolve, file it away.
import { advanceChain } from "./chainCombo.js";
import { applyCardEffects } from "./cardEffects.js";
import { drawCards } from "./deckPiles.js";

export function cardCost(card) { return Math.max(0, card.def.cost - (card.up && card.def.cost >= 2 ? 0 : 0)); }
export function canPlay(combat, card) { return !combat.over && combat.energy >= cardCost(card); }

export function playCard(run, combat, handIndex) {
  const card = combat.hand[handIndex];
  if (!card || !canPlay(combat, card)) return null;
  combat.energy -= cardCost(card);
  combat.hand.splice(handIndex, 1);
  run.stats.cardsPlayed += 1;
  const chain = advanceChain(run, combat, card.def);
  if (chain.label) combat.callout = chain.label;
  let target = combat.enemies[combat.targetIdx];
  if (!target || target.hp <= 0) target = combat.enemies.find((e) => e.hp > 0);
  applyCardEffects(run, combat, card, target, chain.bonus);
  if (combat.pendingDraw) { drawCards(run, combat, combat.pendingDraw); combat.pendingDraw = 0; }
  if (card.def.kind === "POW") combat.exhaust.push(card);
  else if (card.def.extras.includes("exhaust")) combat.exhaust.push(card);
  else combat.discard.push(card);
  if (combat.enemies.every((e) => e.hp <= 0)) combat.over = true;
  return { card, chain };
}
export function retarget(combat, enemyIdx) {
  if (combat.enemies[enemyIdx]?.hp > 0) combat.targetIdx = enemyIdx;
}
