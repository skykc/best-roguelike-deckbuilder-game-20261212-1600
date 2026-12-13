// All 52 relics, indexed. Elites drop uncommon+, bosses offer boss relics.
import { RELICS_COMMON } from "./relicsCommon.js";
import { RELICS_UNCOMMON } from "./relicsUncommon.js";
import { RELICS_RARE } from "./relicsRare.js";
import { RELICS_BOSS } from "./relicsBoss.js";

export const ALL_RELICS = [...RELICS_COMMON, ...RELICS_UNCOMMON, ...RELICS_RARE, ...RELICS_BOSS];
export const RELIC_BY_ID = new Map(ALL_RELICS.map((r) => [r.id, r]));

export function relicById(id) {
  const relic = RELIC_BY_ID.get(id);
  if (!relic) throw new Error("unknown relic id: " + id);
  return relic;
}

export function relicsOfRarity(rarity) {
  return ALL_RELICS.filter((r) => r.rarity === rarity);
}
