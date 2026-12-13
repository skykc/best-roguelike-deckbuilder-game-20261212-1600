// Travelling the branching map: a node is reachable only along a drawn edge
// from where you stand. Arriving opens that room — fight, rest, shop, event.
import { nodeById, reachableNodes } from "./mapGen.js";

export function isReachable(run, nodeId) {
  return reachableNodes(run.map, run.currentNodeId).some((n) => n.id === nodeId);
}

export function travelTo(run, nodeId) {
  if (!isReachable(run, nodeId)) return null;
  const node = nodeById(run.map, nodeId);
  node.visited = true;
  run.currentNodeId = nodeId;
  run.floorsTotal += 1;
  return node;
}

export function currentFloorLabel(run) {
  const node = run.currentNodeId !== null ? nodeById(run.map, run.currentNodeId) : null;
  const floor = node ? node.floor : 0;
  return `ACT ${run.act} · F${floor}/10`;
}
