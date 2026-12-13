// Post-combat rewards: gold, a draft, relics from elites and bosses,
// potions sometimes — all announced with numbers before you choose.
import { pick } from "../core/rng.js";
import { relicsOfRarity } from "../data/relics/allRelics.js";
import { POTIONS } from "../data/potions.js";
import { combatGoldReward } from "./combatState.js";
import { draftOffers } from "./draftRules.js";
import { gainPotion, heal } from "./runState.js";

export function unownedRelic(run, rarities) {
  const pool = rarities.flatMap((r) => relicsOfRarity(r)).filter((r) => !run.relics.includes(r.id));
  if (pool.length === 0) return null;
  return pick(run.rng, pool).id;
}

export function combatRewards(game) {
  const run = game.run;
  const combat = game.combat;
  const kind = combat.kind;
  const gold = combatGoldReward(run, kind) + combat.totals.goldBonus;
  run.gold += gold;
  const healed = combat.totals.healAfterCombat ? heal(run, combat.totals.healAfterCombat) : 0;

  let relicId = null;
  if (kind === "elite") relicId = unownedRelic(run, ["uncommon", "rare", "common"]);
  if (kind === "boss") relicId = unownedRelic(run, ["boss", "rare"]);

  let potionId = null;
  if (run.rng() < 0.4) {
    const candidate = pick(run.rng, POTIONS).id;
    if (gainPotion(run, candidate)) potionId = candidate;
  }

  return {
    gold,
    healed,
    relicId,
    potionId,
    offers: draftOffers(run.rng, kind),
    kind,
  };
}
