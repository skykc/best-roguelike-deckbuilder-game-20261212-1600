// All 48 relics Tessa can pry off the causeway.
import { RELICS_COMMON } from "./relicsCommon.js";
import { RELICS_UNCOMMON } from "./relicsUncommon.js";
import { RELICS_RARE } from "./relicsRare.js";
import { RELICS_BOSS } from "./relicsBoss.js";

export const ALL_RELICS = [...RELICS_COMMON, ...RELICS_UNCOMMON, ...RELICS_RARE, ...RELICS_BOSS]
  .map(([name, rarity, icon, desc, stat, value], i) => ({ id: i, name, rarity, icon, desc, stat, value }));
export const RELIC_BY_NAME = new Map(ALL_RELICS.map((r) => [r.name, r]));
