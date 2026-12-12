// Resolving the 24 roadside events; returns a line for the ledger.
import { pick } from "../core/rng.js";
import { draftPool } from "../data/cards/allCards.js";
import { POTIONS } from "../data/potions.js";
import { rollRelic } from "./rewards.js";
import { grantRelic, relicStat } from "./relicHooks.js";
import { addGold, cardInstance, potionSlots } from "./runState.js";

export function resolveEvent(run, code) {
  const heal = (n) => { run.hp = Math.min(run.maxHp, run.hp + n); return `Healed ${n} HP.`; };
  const hurt = (n) => { run.hp -= n; return `Lost ${n} HP.`; };
  const gainRelic = () => {
    const r = rollRelic(run, ["common", "uncommon", "rare"]);
    if (r) { grantRelic(run, r.name); return `Gained relic: ${r.name}.`; }
    addGold(run, 60); return "No relics left on this road: +60 gold.";
  };
  const gainCard = (rareOnly = false) => {
    const pool = draftPool().filter((c) => !rareOnly || c.rarity === "rare");
    const c = pick(run.rng, pool);
    run.deck.push(cardInstance(c.name));
    return `Added ${c.name} to the deck (${run.deck.length} cards).`;
  };
  const upgrade = () => {
    const up = run.deck.filter((c) => !c.up);
    if (!up.length) return heal(8);
    const c = pick(run.rng, up); c.up = true;
    return `Upgraded ${c.name}+.`;
  };
  const table = {
    payHeal30: () => { addGold(run, -30); return heal(14); },
    stealGold: () => { addGold(run, 45); return `+45 gold. ${hurt(6)}`; },
    cardForRelic: () => { run.deck.splice(Math.floor(run.rng() * run.deck.length), 1); return gainRelic(); },
    heal6: () => heal(6), heal10: () => heal(10), heal16: () => heal(16), heal4: () => heal(4),
    heal12: () => heal(12), heal5: () => heal(5), heal9: () => heal(9), heal15: () => heal(15),
    heal8: () => heal(8), heal7: () => heal(7), heal18: () => heal(18),
    fountain: () => { addGold(run, -20); run.pendingToll += 3; return "Next fight starts with +3 Toll."; },
    upgrade, gold40: () => { addGold(run, 40); return "+40 gold."; },
    pay35: () => { addGold(run, -35); return heal(16); },
    bridgeFast: () => { addGold(run, 50); return `+50 gold. ${hurt(5)}`; },
    bellRelic: () => `${hurt(8)} ${gainRelic()}`,
    maxHp6: () => { run.maxHp += 6; run.hp += 6; return "+6 Max HP."; },
    maxHp8: () => { run.maxHp += 8; run.hp += 8; return "+8 Max HP."; },
    maxHp7: () => { run.maxHp += 7; run.hp += 7; return "+7 Max HP."; },
    perfume: () => { addGold(run, -40); run.pendingSapAll += 2; return "Next fight: all enemies start with 2 Sap."; },
    nothing: () => "Tessa walks on, ledger unmarked.",
    removeCard: () => {
      const i = run.deck.findIndex((c) => c.def.rarity === "starter");
      run.deck.splice(i >= 0 ? i : 0, 1);
      return `Removed a card. Deck is now ${run.deck.length}.`;
    },
    gainCard: () => gainCard(),
    dive: () => { addGold(run, 70); return `+70 gold. ${hurt(9)}`; },
    toll3: () => { run.pendingToll += 3; return "Next fight starts with +3 Toll."; },
    buyRelic60: () => { addGold(run, -60); return gainRelic(); },
    gold25: () => { addGold(run, 25); return "+25 gold."; },
    gold30: () => { addGold(run, 30); return "+30 gold."; },
    gold35: () => { addGold(run, 35); return "+35 gold."; },
    gold60: () => { addGold(run, 60); return "+60 gold."; },
    ashRain: () => { run.maxHp += 5; return `+5 Max HP. ${hurt(4)}`; },
    rareCard50: () => { addGold(run, -50); return gainCard(true); },
    duelRelic: () => `${hurt(10)} ${gainRelic()}`,
    garden3: () => { addGold(run, 55); return `+55 gold. ${hurt(7)}`; },
    paySelf: () => { addGold(run, -25); return heal(18); },
    potion: () => {
      if (run.potions.length >= potionSlots(run, relicStat)) return heal(8);
      const p = pick(run.rng, POTIONS)[0];
      run.potions.push(p);
      return `Gained potion: ${p}.`;
    },
    chainSong: () => { run.pendingChain += 1; return "Next fight: your chain starts at 1 link."; },
    unionBonus: () => { addGold(run, 45); return `+45 gold. ${heal(6)}`; },
    donateRelic: () => gainRelic(),
    shadowSign: () => `${hurt(12)} ${gainCard(true)}`,
  };
  return (table[code] ?? (() => "The road shrugs."))();
}
