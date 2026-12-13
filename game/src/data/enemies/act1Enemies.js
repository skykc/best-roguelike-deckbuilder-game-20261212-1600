// Act 1 — The Ashen Tollgate. Eleven foes who collect debts in cinders.
// Moves cycle in order; the intent badge always shows the exact next move.
export const ACT1_ENEMIES = [
  { id: "cinder-imp", name: "Cinder Imp", act: 1, hp: 28, shape: "imp", hue: 18, moves: [{ kind: "attack", dmg: 6 }, { kind: "attack", dmg: 4, hits: 2 }, { kind: "buff", str: 1 }] },
  { id: "ash-hound", name: "Ash Hound", act: 1, hp: 34, shape: "hound", hue: 28, moves: [{ kind: "attack", dmg: 8 }, { kind: "attack", dmg: 5 }, { kind: "attack", dmg: 10 }] },
  { id: "toll-rat", name: "Toll Rat", act: 1, hp: 24, shape: "rat", hue: 40, moves: [{ kind: "attack", dmg: 5 }, { kind: "debuff", weak: 1 }, { kind: "attack", dmg: 7 }] },
  { id: "soot-wraith", name: "Soot Wraith", act: 1, hp: 32, shape: "wraith", hue: 260, moves: [{ kind: "debuff", vuln: 1 }, { kind: "attack", dmg: 9 }, { kind: "block", amt: 8 }] },
  { id: "gate-sentry", name: "Gate Sentry", act: 1, hp: 44, shape: "sentry", hue: 200, moves: [{ kind: "block", amt: 10 }, { kind: "attack", dmg: 9 }, { kind: "attack", dmg: 12 }] },
  { id: "ember-moth", name: "Ember Moth", act: 1, hp: 26, shape: "moth", hue: 35, moves: [{ kind: "attack", dmg: 4, hits: 2 }, { kind: "buff", str: 2 }, { kind: "attack", dmg: 8 }] },
  { id: "charcoal-brute", name: "Charcoal Brute", act: 1, hp: 56, shape: "brute", hue: 15, moves: [{ kind: "attack", dmg: 13 }, { kind: "block", amt: 12 }, { kind: "attack", dmg: 16 }] },
  { id: "ledger-leech", name: "Ledger Leech", act: 1, hp: 30, shape: "leech", hue: 330, moves: [{ kind: "attack", dmg: 6, heal: 4 }, { kind: "debuff", weak: 1 }, { kind: "attack", dmg: 8 }] },
  { id: "smoke-piper", name: "Smoke Piper", act: 1, hp: 36, shape: "piper", hue: 280, moves: [{ kind: "buff", str: 2 }, { kind: "attack", dmg: 7, hits: 2 }, { kind: "debuff", vuln: 1 }] },
  { id: "rust-knight", name: "Rust Knight", act: 1, hp: 62, shape: "knight", hue: 25, elite: true, moves: [{ kind: "attack", dmg: 12 }, { kind: "block", amt: 14 }, { kind: "attack", dmg: 7, hits: 2 }, { kind: "buff", str: 2 }] },
  { id: "the-auditor", name: "The Auditor", act: 1, hp: 70, shape: "auditor", hue: 45, elite: true, moves: [{ kind: "debuff", weak: 2 }, { kind: "attack", dmg: 14 }, { kind: "block", amt: 16 }, { kind: "attack", dmg: 18 }] },
];
