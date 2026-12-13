// Eight bosses, two per act. The Act 4 finale, THE FIRST KEEPER, fights in
// two phases: at half HP the ledger opens and every move gains a second hit.
export const BOSSES = [
  { id: "boss-tollgate-warden", name: "Warden of the Ashen Tollgate", act: 1, hp: 150, shape: "warden", hue: 20, boss: true, moves: [{ kind: "attack", dmg: 14 }, { kind: "block", amt: 18 }, { kind: "attack", dmg: 9, hits: 2 }, { kind: "buff", str: 2 }] },
  { id: "boss-ember-dragon", name: "Vesskar, the Ember Dragon", act: 1, hp: 175, shape: "dragon", hue: 12, boss: true, moves: [{ kind: "attack", dmg: 11, hits: 2 }, { kind: "debuff", weak: 1 }, { kind: "attack", dmg: 20 }, { kind: "buff", str: 3 }] },
  { id: "boss-salt-queen", name: "Queen of the Saltmarket", act: 2, hp: 208, shape: "queen", hue: 45, boss: true, moves: [{ kind: "debuff", weak: 2 }, { kind: "attack", dmg: 17, hits: 2 }, { kind: "block", amt: 26 }, { kind: "attack", dmg: 26 }] },
  { id: "boss-brine-leviathan", name: "The Brine Leviathan", act: 2, hp: 235, shape: "leviathan", hue: 175, boss: true, moves: [{ kind: "attack", dmg: 22 }, { kind: "attack", dmg: 13, hits: 2 }, { kind: "block", amt: 30 }, { kind: "buff", str: 3 }] },
  { id: "boss-ink-sovereign", name: "Sovereign of the Inkdark", act: 3, hp: 292, shape: "sovereign", hue: 270, boss: true, moves: [{ kind: "debuff", vuln: 2 }, { kind: "attack", dmg: 19, hits: 2 }, { kind: "block", amt: 32 }, { kind: "attack", dmg: 30 }] },
  { id: "boss-crossed-out-god", name: "The Crossed-Out God", act: 3, hp: 322, shape: "god", hue: 285, boss: true, moves: [{ kind: "attack", dmg: 24 }, { kind: "debuff", weak: 2 }, { kind: "attack", dmg: 15, hits: 3 }, { kind: "buff", str: 4 }] },
  { id: "boss-glass-cathedral", name: "Heart of the Glass Cathedral", act: 4, hp: 398, shape: "cathedral", hue: 195, boss: true, moves: [{ kind: "block", amt: 36 }, { kind: "attack", dmg: 22, hits: 2 }, { kind: "debuff", weak: 2 }, { kind: "attack", dmg: 34 }] },
  { id: "boss-first-keeper", name: "THE FIRST KEEPER", act: 4, hp: 480, shape: "firstkeeper", hue: 38, boss: true, twoPhase: true, moves: [{ kind: "attack", dmg: 26 }, { kind: "debuff", vuln: 2 }, { kind: "attack", dmg: 17, hits: 2 }, { kind: "block", amt: 34 }, { kind: "buff", str: 3 }] },
];

export function bossesOfAct(act) {
  return BOSSES.filter((b) => b.act === act);
}
