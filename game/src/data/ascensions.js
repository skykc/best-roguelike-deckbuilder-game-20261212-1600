// Ten ascension levels for toll-keepers who found the road too easy.
export const ASCENSIONS = [
  "A1 · Enemies +10% HP", "A2 · Elites hit +2 harder", "A3 · Rest heals 25% less",
  "A4 · Bosses gain 2 Might", "A5 · Shops charge 10% more", "A6 · Start with 60 gold",
  "A7 · Enemies +20% HP", "A8 · One fewer potion slot", "A9 · Elites heal when they buff",
  "A10 · The Ninth Tollkeeper knows your deck",
];
export function ascensionHpMult(level) { return 1 + (level >= 7 ? 0.2 : level >= 1 ? 0.1 : 0); }
