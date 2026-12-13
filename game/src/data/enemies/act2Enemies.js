// Act 2 — The Saltmarket Below. Eleven foes who price everything, including you.
export const ACT2_ENEMIES = [
  { id: "brine-eel", name: "Brine Eel", act: 2, hp: 48, shape: "eel", hue: 170, moves: [{ kind: "attack", dmg: 9 }, { kind: "attack", dmg: 6, hits: 2 }, { kind: "debuff", weak: 1 }] },
  { id: "salt-golem", name: "Salt Golem", act: 2, hp: 78, shape: "golem", hue: 45, moves: [{ kind: "block", amt: 16 }, { kind: "attack", dmg: 15 }, { kind: "attack", dmg: 18 }] },
  { id: "market-shade", name: "Market Shade", act: 2, hp: 52, shape: "wraith", hue: 190, moves: [{ kind: "debuff", vuln: 2 }, { kind: "attack", dmg: 12 }, { kind: "attack", dmg: 8, hits: 2 }] },
  { id: "coin-wasp", name: "Coin Wasp", act: 2, hp: 40, shape: "wasp", hue: 50, moves: [{ kind: "attack", dmg: 5, hits: 3 }, { kind: "buff", str: 2 }, { kind: "attack", dmg: 11 }] },
  { id: "preserved-priest", name: "Preserved Priest", act: 2, hp: 64, shape: "priest", hue: 60, moves: [{ kind: "buff", str: 3 }, { kind: "block", amt: 14 }, { kind: "attack", dmg: 14 }] },
  { id: "tide-revenant", name: "Tide Revenant", act: 2, hp: 68, shape: "revenant", hue: 205, moves: [{ kind: "attack", dmg: 13 }, { kind: "attack", dmg: 13 }, { kind: "block", amt: 18 }] },
  { id: "salt-witch", name: "Salt Witch", act: 2, hp: 56, shape: "witch", hue: 300, moves: [{ kind: "debuff", weak: 2 }, { kind: "attack", dmg: 11, hits: 2 }, { kind: "buff", str: 2 }] },
  { id: "crystal-crab", name: "Crystal Crab", act: 2, hp: 72, shape: "crab", hue: 185, moves: [{ kind: "block", amt: 20 }, { kind: "attack", dmg: 14 }, { kind: "attack", dmg: 9, hits: 2 }] },
  { id: "debt-collector", name: "Debt Collector", act: 2, hp: 66, shape: "collector", hue: 0, moves: [{ kind: "attack", dmg: 12 }, { kind: "debuff", vuln: 1 }, { kind: "attack", dmg: 17 }] },
  { id: "the-weighmaster", name: "The Weighmaster", act: 2, hp: 105, shape: "brute", hue: 40, elite: true, moves: [{ kind: "attack", dmg: 16 }, { kind: "block", amt: 22 }, { kind: "attack", dmg: 10, hits: 2 }, { kind: "buff", str: 3 }] },
  { id: "mother-of-brine", name: "Mother of Brine", act: 2, hp: 118, shape: "mother", hue: 175, elite: true, moves: [{ kind: "debuff", weak: 2 }, { kind: "attack", dmg: 15, hits: 2 }, { kind: "block", amt: 20 }, { kind: "attack", dmg: 22 }] },
];
