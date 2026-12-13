// All 44 foes plus 8 bosses, indexed for encounters and the scale strip.
import { ACT1_ENEMIES } from "./act1Enemies.js";
import { ACT2_ENEMIES } from "./act2Enemies.js";
import { ACT3_ENEMIES } from "./act3Enemies.js";
import { ACT4_ENEMIES } from "./act4Enemies.js";
import { BOSSES } from "./bosses.js";

export const ALL_FOES = [...ACT1_ENEMIES, ...ACT2_ENEMIES, ...ACT3_ENEMIES, ...ACT4_ENEMIES];
export const ALL_ENEMIES = [...ALL_FOES, ...BOSSES];
export const ENEMY_BY_ID = new Map(ALL_ENEMIES.map((e) => [e.id, e]));

export function foesOfAct(act, eliteOnly = false) {
  return ALL_FOES.filter((e) => e.act === act && Boolean(e.elite) === eliteOnly);
}

export function enemyById(id) {
  const foe = ENEMY_BY_ID.get(id);
  if (!foe) throw new Error("unknown enemy id: " + id);
  return foe;
}
