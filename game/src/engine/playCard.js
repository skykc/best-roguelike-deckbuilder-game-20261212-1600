// Playing a card: pay energy, pay any toll in HP (written down forever),
// register the chain, resolve effects, move the card to discard or exhaust.
import { cardById } from "../data/cards/allCards.js";
import { registerPlay, chainLabel, TOLL_SPEND_COST } from "./chainCombo.js";
import { applyCardEffects } from "./cardEffects.js";
import { drawCards } from "./deckPiles.js";
import { ledgerLine } from "../data/commentary.js";

export function canPlay(game, card) {
  return game.combat && !game.combat.over && game.combat.energy >= card.cost;
}

export function playCardAt(game, handIndex, targetIndex = null) {
  const combat = game.combat;
  const run = game.run;
  if (!combat || combat.over) return false;
  const cardId = combat.piles.hand[handIndex];
  if (!cardId) return false;
  const card = cardById(cardId);
  if (combat.energy < card.cost) {
    game.callout("NOT ENOUGH ENERGY");
    return false;
  }
  const living = combat.enemies.filter((e) => e.hp > 0);
  const target = card.all ? null
    : targetIndex !== null ? combat.enemies[targetIndex]
    : living[0];
  if ((card.dmg || card.burn || card.poison || card.weak || card.vuln) && !card.all && (!target || target.hp <= 0)) {
    return false;
  }

  combat.energy -= card.cost;
  combat.piles.hand.splice(handIndex, 1);
  run.stats.cardsPlayed += 1;

  if (card.toll) {
    run.hp -= card.toll;
    run.stats.tollPaid += card.toll;
    game.addFloater(null, `TOLL PAID ${card.toll}`, "#ffd94d");
    game.log(`${card.name} collects its toll: −${card.toll} HP, written down.`);
  }

  const extra = combat.totals.chainBonus + combat.powers.chainBonus;
  const { bonus, brokeFor, count } = registerPlay(combat.chain, card.suit, extra, combat.totals.tollOnBreak);
  if (count > run.stats.bestChain) run.stats.bestChain = count;
  if (brokeFor > 0) {
    combat.toll += brokeFor;
    game.callout(`CHAIN BROKEN — TOLL +${brokeFor}`);
    game.log(`The chain breaks and the toll pays ${brokeFor} tokens.`);
  } else if (count >= 2) {
    game.callout(chainLabel(combat.chain, extra));
  }

  applyCardEffects(game, card, target, bonus);
  game.log(`${card.name} played${bonus ? ` (chain +${bonus})` : ""}. ${ledgerLine(run.rng)}`);
  game.sound.card(card.suit);

  if (card.exhaust || card.type === "power") combat.piles.exhaustPile.push(cardId);
  else combat.piles.discardPile.push(cardId);

  game.afterAction();
  return true;
}

export function spendToll(game) {
  const combat = game.combat;
  if (!combat || combat.over) return false;
  if (combat.toll < TOLL_SPEND_COST) {
    game.callout(`NEED ${TOLL_SPEND_COST} TOLL — YOU HAVE ${combat.toll}`);
    return false;
  }
  combat.toll -= TOLL_SPEND_COST;
  combat.energy += 1;
  drawCards(game.run.rng, combat.piles, 1);
  game.callout("TOLL SPENT — +1 ENERGY, DRAW 1");
  game.sound.ui();
  return true;
}
