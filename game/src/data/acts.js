// Four acts, ten floors each. The map of each act ends at its boss; the run
// ends only when the First Keeper's ledger closes — or yours does.
export const ACTS = [
  { n: 1, name: "The Ashen Tollgate", hue: 22, sky: ["#2a1408", "#120806"], accent: "#ff7a2f", floors: 10, blurb: "Every debt begins as a spark." },
  { n: 2, name: "The Saltmarket Below", hue: 45, sky: ["#241c0c", "#100d06"], accent: "#f2e6c9", floors: 10, blurb: "Everything is priced. Even mercy." },
  { n: 3, name: "The Inkdark Stacks", hue: 268, sky: ["#170f2e", "#0a0618"], accent: "#b78bff", floors: 10, blurb: "What was crossed out still reads you." },
  { n: 4, name: "The Glass Cathedral", hue: 195, sky: ["#08222e", "#04121a"], accent: "#6fe3ff", floors: 10, blurb: "Light through every crack you made." },
];

export function actInfo(n) {
  return ACTS[n - 1];
}

export const TOTAL_FLOORS = ACTS.reduce((sum, a) => sum + a.floors, 0);
