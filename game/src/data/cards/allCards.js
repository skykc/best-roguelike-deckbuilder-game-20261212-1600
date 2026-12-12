// The full 122-card ledger, gathered from its twelve suit files.
import { EMBER_ATTACKS } from "./emberAttacks.js";
import { EMBER_SKILLS } from "./emberSkills.js";
import { SALT_ATTACKS } from "./saltAttacks.js";
import { SALT_SKILLS } from "./saltSkills.js";
import { VERDIGRIS_ATTACKS } from "./verdigrisAttacks.js";
import { VERDIGRIS_SKILLS } from "./verdigrisSkills.js";
import { VIOLET_ATTACKS } from "./violetAttacks.js";
import { VIOLET_SKILLS } from "./violetSkills.js";
import { TOLL_CARDS } from "./tollCards.js";
import { CHAIN_CARDS } from "./chainCards.js";
import { POWER_CARDS } from "./powerCards.js";
import { STARTER_CARDS } from "./starterCards.js";

const FILES = [EMBER_ATTACKS, EMBER_SKILLS, SALT_ATTACKS, SALT_SKILLS, VERDIGRIS_ATTACKS,
  VERDIGRIS_SKILLS, VIOLET_ATTACKS, VIOLET_SKILLS, TOLL_CARDS, CHAIN_CARDS, POWER_CARDS, STARTER_CARDS];

export const ALL_CARDS = FILES.flat().map(([name, cost, suit, kind, dmg, block, extras, rarity], i) => ({
  id: i, name, cost, suit, kind, dmg, block, extras: extras ? extras.split(" ") : [], rarity,
}));
export const CARD_BY_NAME = new Map(ALL_CARDS.map((c) => [c.name, c]));
export function starterDeckNames() { return STARTER_CARDS.map((c) => c[0]); }
export function draftPool() { return ALL_CARDS.filter((c) => c.rarity !== "starter"); }
