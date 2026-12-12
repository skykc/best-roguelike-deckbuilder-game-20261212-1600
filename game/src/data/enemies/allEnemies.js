// Every foe on the causeway: 36 road enemies and 12 bosses.
import { ACT1_ENEMIES } from "./act1Enemies.js";
import { ACT2_ENEMIES } from "./act2Enemies.js";
import { ACT3_ENEMIES } from "./act3Enemies.js";
import { ACT4_ENEMIES } from "./act4Enemies.js";
import { BOSSES } from "./bosses.js";

export const ENEMIES_BY_ACT = [ACT1_ENEMIES, ACT2_ENEMIES, ACT3_ENEMIES, ACT4_ENEMIES]
  .map((list, i) => list.map(([name, hp, arch, pattern, gold]) => ({ name, hp, arch, pattern, gold, act: i + 1, boss: false })));
export const ALL_ENEMIES = ENEMIES_BY_ACT.flat();
export const ALL_BOSSES = BOSSES.map(([name, hp, arch, pattern, gold, act, title]) =>
  ({ name, hp, arch, pattern, gold, act, title, boss: true }));
export function bossesForAct(act) { return ALL_BOSSES.filter((b) => b.act === act); }
