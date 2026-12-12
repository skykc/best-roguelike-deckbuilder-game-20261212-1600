// The four acts of the Cinder Causeway, each a toll-road with its own weather.
export const ACTS = [
  { n: 1, name: "The Ashen Tollgate", tag: "where the road begins in cinders", sky: ["#2b1408", "#571f0a", "#0d0705"], accent: "#ff9a3c", rows: 12 },
  { n: 2, name: "The Saltmarket Below", tag: "trading floors under a drowned sky", sky: ["#06222b", "#0b3d4a", "#04141a"], accent: "#7fe7dc", rows: 12 },
  { n: 3, name: "The Verdigris Foundry", tag: "every bell here was somebody's debt", sky: ["#0a2418", "#14402a", "#05120c"], accent: "#5fe8a8", rows: 13 },
  { n: 4, name: "The Ninth Toll", tag: "the last gate, and it knows your name", sky: ["#1d0b33", "#341257", "#0c0518"], accent: "#c99aff", rows: 13 },
];
export function actByNumber(n) { return ACTS[Math.min(ACTS.length, Math.max(1, n)) - 1]; }
