// Act 3 — The Inkdark Stacks. Eleven foes made of everything ever crossed out.
export const ACT3_ENEMIES = [
  { id: "ink-serpent", name: "Ink Serpent", act: 3, hp: 82, shape: "serpent", hue: 265, moves: [{ kind: "attack", dmg: 13 }, { kind: "debuff", weak: 2 }, { kind: "attack", dmg: 9, hits: 2 }] },
  { id: "marginal-ghost", name: "Marginal Ghost", act: 3, hp: 74, shape: "wraith", hue: 275, moves: [{ kind: "debuff", vuln: 2 }, { kind: "attack", dmg: 16 }, { kind: "block", amt: 16 }] },
  { id: "quill-knight", name: "Quill Knight", act: 3, hp: 98, shape: "knight", hue: 250, moves: [{ kind: "attack", dmg: 15 }, { kind: "block", amt: 20 }, { kind: "attack", dmg: 11, hits: 2 }] },
  { id: "blot-beast", name: "Blot Beast", act: 3, hp: 110, shape: "brute", hue: 285, moves: [{ kind: "attack", dmg: 19 }, { kind: "attack", dmg: 19 }, { kind: "buff", str: 3 }] },
  { id: "redactor", name: "The Redactor", act: 3, hp: 88, shape: "auditor", hue: 0, moves: [{ kind: "debuff", weak: 2 }, { kind: "attack", dmg: 14, hits: 2 }, { kind: "block", amt: 18 }] },
  { id: "paper-dragon", name: "Paper Dragon", act: 3, hp: 96, shape: "dragon", hue: 35, moves: [{ kind: "attack", dmg: 12, hits: 2 }, { kind: "buff", str: 2 }, { kind: "attack", dmg: 21 }] },
  { id: "footnote-fiend", name: "Footnote Fiend", act: 3, hp: 70, shape: "imp", hue: 295, moves: [{ kind: "attack", dmg: 8, hits: 3 }, { kind: "debuff", vuln: 2 }, { kind: "attack", dmg: 15 }] },
  { id: "archive-spider", name: "Archive Spider", act: 3, hp: 84, shape: "spider", hue: 240, moves: [{ kind: "debuff", weak: 1 }, { kind: "attack", dmg: 14 }, { kind: "attack", dmg: 14 }] },
  { id: "sealed-tome", name: "The Sealed Tome", act: 3, hp: 120, shape: "tome", hue: 30, moves: [{ kind: "block", amt: 26 }, { kind: "attack", dmg: 18 }, { kind: "buff", str: 4 }] },
  { id: "chief-librarian", name: "Chief Librarian", act: 3, hp: 150, shape: "priest", hue: 260, elite: true, moves: [{ kind: "debuff", weak: 2 }, { kind: "attack", dmg: 17, hits: 2 }, { kind: "block", amt: 24 }, { kind: "attack", dmg: 26 }] },
  { id: "the-unwritten", name: "The Unwritten", act: 3, hp: 165, shape: "wraith", hue: 280, elite: true, moves: [{ kind: "attack", dmg: 20 }, { kind: "debuff", vuln: 3 }, { kind: "attack", dmg: 13, hits: 3 }, { kind: "buff", str: 3 }] },
];
