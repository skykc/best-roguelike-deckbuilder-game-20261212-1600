// The chain rule, the heart of Emberledger: play one suit in a row and each link
// pays bonus damage and Block; break the chain with a new suit and the toll pays
// you Toll tokens equal to the links you broke. Toll cards are wild and never break.
import { SUITS } from "../data/hero.js";
import { relicStat } from "./relicHooks.js";

export function chainBonusPerLink(run, combat) {
  return 2 + relicStat(run, "chainBonus") + (combat.powers.powerChain ? 2 : 0);
}
// Returns {bonus, broke, tollPaid, label} and updates combat.chain.
export function advanceChain(run, combat, card) {
  const chain = combat.chain;
  const wild = card.suit === "Toll";
  if (!chain.suit || wild || chain.suit === "Toll" || card.suit === chain.suit) {
    if (!wild && chain.suit === "Toll") chain.suit = card.suit;
    if (!chain.suit) chain.suit = card.suit;
    chain.count += 1;
    const bonus = (chain.count - 1) * chainBonusPerLink(run, combat);
    run.stats.maxChain = Math.max(run.stats.maxChain, chain.count);
    return { bonus, broke: 0, tollPaid: 0, label: chain.count > 1 ? `${SUITS[chain.suit].chainName} ×${chain.count} +${bonus}` : "" };
  }
  const broke = chain.count;
  const tollPaid = broke >= 2 ? broke + relicStat(run, "breakToll") + (combat.powers.powerToll ? 1 : 0) : 0;
  combat.toll += tollPaid;
  run.stats.chainsBroken += broke >= 2 ? 1 : 0;
  chain.suit = card.suit;
  chain.count = 1;
  return { bonus: 0, broke, tollPaid, label: tollPaid > 0 ? `CHAIN BROKEN ×${broke} → +${tollPaid} TOLL` : "" };
}
export function spendToll(combat) {
  if (combat.toll < 3) return false;
  combat.toll -= 3;
  combat.energy += 1;
  combat.pendingDraw += 1;
  return true;
}
