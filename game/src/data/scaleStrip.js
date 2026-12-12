// The footer strip printed on every screen; every number is counted from the data itself.
import { ALL_CARDS } from "./cards/allCards.js";
import { ALL_ENEMIES, ALL_BOSSES } from "./enemies/allEnemies.js";
import { ALL_RELICS } from "./relics/allRelics.js";
import { ACTS } from "./acts.js";
import { EVENTS } from "./events.js";
import { POTIONS } from "./potions.js";
import { COMMENTARY_COUNT } from "./commentary.js";

export const SCALE = {
  cards: ALL_CARDS.length,
  enemies: ALL_ENEMIES.length,
  bosses: ALL_BOSSES.length,
  relics: ALL_RELICS.length,
  acts: ACTS.length,
  events: EVENTS.length,
  potions: POTIONS.length,
  commentary: COMMENTARY_COUNT,
};
export function scaleStripText() {
  return `${SCALE.cards} CARDS · ${SCALE.enemies} ENEMIES · ${SCALE.bosses} BOSSES · ${SCALE.relics} RELICS · ` +
    `${SCALE.acts} ACTS · ${SCALE.events} EVENTS · ${SCALE.potions} POTIONS · ${SCALE.commentary} LEDGER LINES`;
}
