// The full card pool: 136 named cards. Drafts, shops and events draw from here.
import { EMBER_ATTACKS } from "./emberAttacks.js";
import { EMBER_SKILLS } from "./emberSkills.js";
import { INK_ATTACKS } from "./inkAttacks.js";
import { INK_SKILLS } from "./inkSkills.js";
import { SALT_ATTACKS } from "./saltAttacks.js";
import { SALT_SKILLS } from "./saltSkills.js";
import { GLASS_ATTACKS } from "./glassAttacks.js";
import { GLASS_SKILLS } from "./glassSkills.js";
import { STARTER_CARDS } from "./starterCards.js";
import { TOLL_CARDS } from "./tollCards.js";

export const ALL_CARDS = [
  ...EMBER_ATTACKS, ...EMBER_SKILLS,
  ...INK_ATTACKS, ...INK_SKILLS,
  ...SALT_ATTACKS, ...SALT_SKILLS,
  ...GLASS_ATTACKS, ...GLASS_SKILLS,
  ...STARTER_CARDS, ...TOLL_CARDS,
];

export const CARD_BY_ID = new Map(ALL_CARDS.map((c) => [c.id, c]));

export function cardById(id) {
  const card = CARD_BY_ID.get(id);
  if (!card) throw new Error("unknown card id: " + id);
  return card;
}

// Draftable pool excludes starters; rarity weights live in draftRules.
export const DRAFT_POOL = ALL_CARDS.filter((c) => c.rarity !== "starter");

export function cardsOfRarity(rarity) {
  return DRAFT_POOL.filter((c) => c.rarity === rarity);
}
