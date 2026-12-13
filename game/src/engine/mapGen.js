// Branching map generation: ten floors per act, three to four nodes a floor,
// edges to the floor above, boss alone at the top. Every road is a choice
// between fights, elites, rest, shop, events and relic treasure.
import { randInt, weightedPick } from "../core/rng.js";
import { actInfo } from "../data/acts.js";

function nodeKindFor(rng, floor, floors, mods) {
  if (floor === floors) return "boss";
  if (floor === 1) return "combat";
  if (floor === floors - 1) return weightedPick(rng, [["rest", 5], ["shop", 2], ["elite", 1]]);
  return weightedPick(rng, [
    ["combat", 46],
    ["elite", 12 + Math.round((mods.eliteBonus || 0) * 100)],
    ["event", 16],
    ["rest", 10],
    ["shop", 8],
    ["treasure", 6],
  ]);
}

export function generateActMap(rng, act, mods = {}) {
  const floors = actInfo(act).floors;
  const nodes = [];
  const byFloor = [];
  let id = 0;
  for (let floor = 1; floor <= floors; floor++) {
    const count = floor === floors ? 1 : randInt(rng, 3, 4);
    const row = [];
    for (let i = 0; i < count; i++) {
      const node = {
        id: id++,
        act,
        floor,
        lane: count === 1 ? 1.5 : i * (3 / (count - 1)),
        kind: nodeKindFor(rng, floor, floors, mods),
        next: [],
        visited: false,
      };
      nodes.push(node);
      row.push(node);
    }
    byFloor.push(row);
  }
  // Edges: each node links to the nearest one or two nodes above it.
  for (let f = 0; f < floors - 1; f++) {
    const row = byFloor[f];
    const above = byFloor[f + 1];
    for (const node of row) {
      const sorted = [...above].sort((a, b) => Math.abs(a.lane - node.lane) - Math.abs(b.lane - node.lane));
      node.next.push(sorted[0].id);
      if (sorted[1] && rng() < 0.55) node.next.push(sorted[1].id);
    }
    // Guarantee every node above is reachable from somewhere.
    for (const up of above) {
      if (!row.some((n) => n.next.includes(up.id))) {
        const nearest = [...row].sort((a, b) => Math.abs(a.lane - up.lane) - Math.abs(b.lane - up.lane))[0];
        nearest.next.push(up.id);
      }
    }
  }
  return { act, floors, nodes, byFloor };
}

export function nodeById(map, id) {
  return map.nodes.find((n) => n.id === id);
}

export function reachableNodes(map, currentId) {
  if (currentId === null || currentId === undefined) return map.byFloor[0];
  const current = nodeById(map, currentId);
  return current.next.map((id) => nodeById(map, id));
}
