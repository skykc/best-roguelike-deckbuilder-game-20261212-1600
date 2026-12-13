// Event resolution: the two printed choices, applied exactly as written —
// HP, gold, cards, relics, potions, max HP. No hidden third option.
import { pick } from "../core/rng.js";
import { EVENTS } from "../data/events.js";
import { POTIONS } from "../data/potions.js";
import { cardOfRarity } from "./draftRules.js";
import { unownedRelic } from "./rewards.js";
import { gainRelic, gainPotion, heal } from "./runState.js";
import { relicById } from "../data/relics/allRelics.js";
import { cardById } from "../data/cards/allCards.js";
import { potionById } from "../data/potions.js";

export function rollEvent(run) {
  return pick(run.rng, EVENTS);
}

export function applyEventChoice(game, choice) {
  const run = game.run;
  const notes = [];
  if (choice.hp) { run.hp += choice.hp; notes.push(`${choice.hp > 0 ? "+" : ""}${choice.hp} HP`); }
  if (choice.heal) { const h = heal(run, choice.heal); notes.push(`healed ${h} HP`); }
  if (choice.gold) { run.gold = Math.max(0, run.gold + choice.gold); notes.push(`${choice.gold > 0 ? "+" : ""}${choice.gold} gold`); }
  if (choice.maxHp) { run.maxHp += choice.maxHp; run.hp += choice.maxHp; notes.push(`+${choice.maxHp} max HP`); }
  if (choice.card) {
    const id = cardOfRarity(run.rng, choice.card);
    run.deck.push(id);
    notes.push(`gained ${cardById(id).name}`);
  }
  if (choice.relic) {
    const id = unownedRelic(run, ["common", "uncommon", "rare"]);
    if (id && gainRelic(run, id)) notes.push(`gained relic ${relicById(id).name}`);
    else { run.gold += 60; notes.push("relic shelf empty: +60 gold"); }
  }
  if (choice.potion) {
    const id = pick(run.rng, POTIONS).id;
    if (gainPotion(run, id)) notes.push(`gained ${potionById(id).name}`);
    else { run.gold += 30; notes.push("potion belt full: +30 gold"); }
  }
  return notes.join(" · ");
}
