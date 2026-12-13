// Ten ascension levels for keepers who found the road too easy. Each level
// is one printed rule; they stack, and the score multiplier stacks with them.
export const ASCENSIONS = [
  { level: 1, name: "Heavier Tolls", rule: "Foes have +8% HP.", hpMul: 1.08 },
  { level: 2, name: "Sharper Intents", rule: "Foe damage +1.", dmgBonus: 1 },
  { level: 3, name: "Thinner Purse", rule: "Start with 30 less gold.", goldPenalty: 30 },
  { level: 4, name: "Colder Hearths", rule: "Rest heals 25% less.", restMul: 0.75 },
  { level: 5, name: "More Auditors", rule: "Elites appear more often.", eliteBonus: 0.08 },
  { level: 6, name: "Heavier Chains", rule: "Foes have +16% HP total.", hpMul: 1.16 },
  { level: 7, name: "Crueller Bells", rule: "Boss damage +2.", bossDmgBonus: 2 },
  { level: 8, name: "Shorter Candles", rule: "Start with −8 max HP.", hpPenalty: 8 },
  { level: 9, name: "The Long Ledger", rule: "Foes have +25% HP total.", hpMul: 1.25 },
  { level: 10, name: "First Keeper's Gaze", rule: "Final boss gains +60 HP.", finalBossHp: 60 },
];

export function ascensionMods(level) {
  const mods = { hpMul: 1, dmgBonus: 0, goldPenalty: 0, restMul: 1, eliteBonus: 0, bossDmgBonus: 0, hpPenalty: 0, finalBossHp: 0 };
  for (const a of ASCENSIONS) {
    if (a.level > level) break;
    if (a.hpMul) mods.hpMul = a.hpMul;
    if (a.dmgBonus) mods.dmgBonus += a.dmgBonus;
    if (a.goldPenalty) mods.goldPenalty += a.goldPenalty;
    if (a.restMul) mods.restMul = a.restMul;
    if (a.eliteBonus) mods.eliteBonus += a.eliteBonus;
    if (a.bossDmgBonus) mods.bossDmgBonus += a.bossDmgBonus;
    if (a.hpPenalty) mods.hpPenalty += a.hpPenalty;
    if (a.finalBossHp) mods.finalBossHp += a.finalBossHp;
  }
  return mods;
}
