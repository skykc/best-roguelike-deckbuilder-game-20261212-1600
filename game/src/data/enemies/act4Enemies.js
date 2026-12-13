// Act 4 — The Glass Cathedral. Eleven foes of light, edge and final accounting.
export const ACT4_ENEMIES = [
  { id: "prism-wraith", name: "Prism Wraith", act: 4, hp: 118, shape: "wraith", hue: 190, moves: [{ kind: "attack", dmg: 18 }, { kind: "debuff", vuln: 2 }, { kind: "attack", dmg: 12, hits: 2 }] },
  { id: "glass-knight", name: "Glass Knight", act: 4, hp: 138, shape: "knight", hue: 195, moves: [{ kind: "attack", dmg: 19 }, { kind: "block", amt: 26 }, { kind: "attack", dmg: 14, hits: 2 }] },
  { id: "mirror-twin", name: "Mirror Twin", act: 4, hp: 104, shape: "twin", hue: 210, moves: [{ kind: "attack", dmg: 11, hits: 2 }, { kind: "buff", str: 3 }, { kind: "attack", dmg: 20 }] },
  { id: "cathedral-bell", name: "Cathedral Bell", act: 4, hp: 160, shape: "bell", hue: 45, moves: [{ kind: "block", amt: 30 }, { kind: "attack", dmg: 22 }, { kind: "debuff", weak: 2 }] },
  { id: "stained-seraph", name: "Stained Seraph", act: 4, hp: 132, shape: "seraph", hue: 320, moves: [{ kind: "attack", dmg: 16, hits: 2 }, { kind: "buff", str: 2 }, { kind: "attack", dmg: 24 }] },
  { id: "obsidian-hound", name: "Obsidian Hound", act: 4, hp: 122, shape: "hound", hue: 230, moves: [{ kind: "attack", dmg: 21 }, { kind: "attack", dmg: 13, hits: 2 }, { kind: "attack", dmg: 21 }] },
  { id: "lens-keeper", name: "Lens Keeper", act: 4, hp: 112, shape: "priest", hue: 35, moves: [{ kind: "debuff", weak: 2 }, { kind: "attack", dmg: 18 }, { kind: "block", amt: 22 }] },
  { id: "shard-swarm", name: "Shard Swarm", act: 4, hp: 96, shape: "swarm", hue: 200, moves: [{ kind: "attack", dmg: 7, hits: 4 }, { kind: "buff", str: 2 }, { kind: "attack", dmg: 16 }] },
  { id: "vitrine-guardian", name: "Vitrine Guardian", act: 4, hp: 150, shape: "golem", hue: 185, moves: [{ kind: "block", amt: 28 }, { kind: "attack", dmg: 20 }, { kind: "attack", dmg: 26 }] },
  { id: "the-glass-pope", name: "The Glass Pope", act: 4, hp: 205, shape: "pope", hue: 200, elite: true, moves: [{ kind: "debuff", weak: 2 }, { kind: "attack", dmg: 20, hits: 2 }, { kind: "block", amt: 30 }, { kind: "attack", dmg: 30 }] },
  { id: "keeper-of-last-light", name: "Keeper of Last Light", act: 4, hp: 225, shape: "seraph", hue: 50, elite: true, moves: [{ kind: "attack", dmg: 24 }, { kind: "buff", str: 4 }, { kind: "attack", dmg: 16, hits: 3 }, { kind: "block", amt: 32 }] },
];
