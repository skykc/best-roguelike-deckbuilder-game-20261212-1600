// Margin notes: 24 openers × 25 closers = 600 possible ledger lines.
import { COMMENTARY_OPENERS } from "./commentaryOpeners.js";
import { COMMENTARY_CLOSERS } from "./commentaryClosers.js";

export const COMMENTARY_COUNT = COMMENTARY_OPENERS.length * COMMENTARY_CLOSERS.length;
export function commentaryLine(rng) {
  const o = COMMENTARY_OPENERS[Math.floor(rng() * COMMENTARY_OPENERS.length)];
  const c = COMMENTARY_CLOSERS[Math.floor(rng() * COMMENTARY_CLOSERS.length)];
  return `${o} ${c}`;
}
