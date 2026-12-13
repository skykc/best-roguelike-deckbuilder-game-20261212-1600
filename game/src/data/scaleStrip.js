// The scale strip printed at the foot of EVERY frame. The numbers are counted
// from the data itself, so the strip can never claim more than the game has.
import { ALL_CARDS } from "./cards/allCards.js";
import { ALL_FOES } from "./enemies/allEnemies.js";
import { BOSSES } from "./enemies/bosses.js";
import { ALL_RELICS } from "./relics/allRelics.js";
import { ACTS } from "./acts.js";
import { EVENTS } from "./events.js";
import { LEDGER_LINES } from "./commentary.js";

export const SCALE = {
  cards: ALL_CARDS.length,
  foes: ALL_FOES.length,
  bosses: BOSSES.length,
  relics: ALL_RELICS.length,
  acts: ACTS.length,
  events: EVENTS.length,
  ledgerLines: LEDGER_LINES.length,
};

export const SCALE_STRIP =
  `${SCALE.cards} CARDS · ${SCALE.foes} FOES · ${SCALE.bosses} BOSSES · ` +
  `${SCALE.relics} RELICS · ${SCALE.acts} ACTS · ${SCALE.events} EVENTS · ` +
  `${SCALE.ledgerLines} LEDGER LINES`;

export const TITLE_WITH_SCALE =
  `EMBERLEDGER — ${SCALE.cards} cards, ${SCALE.foes} foes, ${SCALE.bosses} bosses, ` +
  `${SCALE.relics} relics: every card you burn is written in the ledger`;
