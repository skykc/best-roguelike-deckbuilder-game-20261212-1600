// Branching room map: 12–13 rows per act, four lanes, edges that braid and fork.
// Row 0 is the gate, the last row is the boss, row 8 is always a rest before the climb.
const NODE_TYPES = ["combat", "combat", "combat", "elite", "event", "shop", "rest", "treasure"];
export const NODE_INFO = {
  combat: { icon: "⚔", label: "Combat" },
  elite: { icon: "💀", label: "Elite" },
  event: { icon: "❓", label: "Event" },
  shop: { icon: "🛒", label: "Shop" },
  rest: { icon: "🔥", label: "Rest" },
  treasure: { icon: "🧰", label: "Treasure" },
  boss: { icon: "👑", label: "Boss" },
  gate: { icon: "⛩", label: "Gate" },
};
export function generateMap(rng, rows) {
  const lanes = 4;
  const nodes = [];
  for (let row = 0; row < rows; row++) {
    for (let lane = 0; lane < lanes; lane++) {
      let type;
      if (row === 0) type = "combat";
      else if (row === rows - 1) type = "boss"; // every lane ends at the same gatekeeper
      else if (row === 8) type = "rest";
      else if (row === 5) type = lane % 2 ? "shop" : "event";
      else type = NODE_TYPES[Math.floor(rng() * NODE_TYPES.length)];
      nodes.push({ id: `${row}-${lane}`, row, lane, type, visited: false, next: [] });
    }
  }
  const at = (row, lane) => nodes[row * lanes + lane];
  for (let row = 0; row < rows - 1; row++) {
    for (let lane = 0; lane < lanes; lane++) {
      const targets = new Set([lane]);
      if (lane > 0 && rng() < 0.55) targets.add(lane - 1);
      if (lane < lanes - 1 && rng() < 0.55) targets.add(lane + 1);
      at(row, lane).next = [...targets].map((l) => at(row + 1, l).id);
    }
    // guarantee every node above is reachable from somewhere below
    for (let lane = 0; lane < lanes; lane++) {
      const id = at(row + 1, lane).id;
      const reachable = [0, 1, 2, 3].some((l) => at(row, l).next.includes(id));
      if (!reachable) at(row, lane).next.push(id);
    }
  }
  return { rows, lanes, nodes };
}
export function nodeById(map, id) { return map.nodes.find((n) => n.id === id); }
export function reachableNext(map, currentId) {
  if (!currentId) return map.nodes.filter((n) => n.row === 0).map((n) => n.id);
  return nodeById(map, currentId)?.next ?? [];
}
