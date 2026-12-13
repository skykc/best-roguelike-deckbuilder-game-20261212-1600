// The 660 ledger lines: every opener paired with every closer, generated
// once and sampled by the combat log so no two runs read quite the same.
import { LEDGER_OPENERS } from "./commentaryOpeners.js";
import { LEDGER_CLOSERS } from "./commentaryClosers.js";

export const LEDGER_LINES = [];
for (const opener of LEDGER_OPENERS) {
  for (const closer of LEDGER_CLOSERS) {
    LEDGER_LINES.push(`${opener} ${closer}`);
  }
}

export function ledgerLine(rng) {
  return LEDGER_LINES[Math.floor(rng() * LEDGER_LINES.length)];
}
