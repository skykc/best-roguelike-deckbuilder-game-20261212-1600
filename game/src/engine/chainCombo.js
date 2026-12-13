// The chain: play one suit in a row and every link pays bonus damage and
// Block. Break the chain with a new suit and the toll pays you Toll tokens
// for every link you broke. Spend 3 Toll for +1 Energy and a card.
import { suitsChain } from "../data/cards/suitInfo.js";

export const TOLL_SPEND_COST = 3;

export function freshChain() {
  return { suit: null, count: 0 };
}

// Bonus per card at the current chain length: +2 per link past the first,
// plus relic/power chainBonus. Chain ×3 with no relics = +4... printed live.
export function chainBonusFor(chain, extraPerLink = 0) {
  if (chain.count < 2) return 0;
  return (chain.count - 1) * (2 + extraPerLink);
}

// Register a played card. Returns {bonus, brokeFor} — bonus applies to this
// card; brokeFor is Toll tokens earned if this card broke the old chain.
export function registerPlay(chain, suit, extraPerLink = 0, tollOnBreak = 0) {
  let brokeFor = 0;
  if (chain.suit && !suitsChain(chain.suit, suit)) {
    brokeFor = chain.count >= 2 ? chain.count + tollOnBreak : 0;
    chain.suit = suit === "toll" ? chain.suit : suit;
    chain.count = 1;
    return { bonus: 0, brokeFor, count: chain.count };
  }
  if (!chain.suit) chain.suit = suit;
  if (suit !== "toll") chain.suit = suit;
  chain.count += 1;
  return { bonus: chainBonusFor(chain, extraPerLink), brokeFor, count: chain.count };
}

export function chainLabel(chain, extraPerLink = 0) {
  if (!chain.suit || chain.count < 2) return null;
  const suitName = chain.suit.toUpperCase();
  return `${suitName} CHAIN ×${chain.count} +${chainBonusFor(chain, extraPerLink)}`;
}

export function resetChain(chain) {
  chain.suit = null;
  chain.count = 0;
}
