// Reward draft: after every fight, choose 1 of 3 cards. Rarity weights and
// the guarantee that the three offers are always distinct named cards.
import { weightedPick, shuffle } from "../core/rng.js";
import { cardsOfRarity } from "../data/cards/allCards.js";

export function rollRarity(rng, kind) {
  if (kind === "boss") return weightedPick(rng, [["rare", 55], ["uncommon", 45]]);
  if (kind === "elite") return weightedPick(rng, [["rare", 30], ["uncommon", 50], ["common", 20]]);
  return weightedPick(rng, [["rare", 12], ["uncommon", 38], ["common", 50]]);
}

export function draftOffers(rng, kind) {
  const offers = [];
  const seen = new Set();
  let guard = 0;
  while (offers.length < 3 && guard++ < 60) {
    const rarity = rollRarity(rng, kind);
    const pool = shuffle(rng, cardsOfRarity(rarity));
    const card = pool.find((c) => !seen.has(c.id));
    if (card) {
      seen.add(card.id);
      offers.push(card.id);
    }
  }
  return offers;
}

export function cardOfRarity(rng, rarity) {
  const pool = cardsOfRarity(rarity);
  return pool[Math.floor(rng() * pool.length)].id;
}
