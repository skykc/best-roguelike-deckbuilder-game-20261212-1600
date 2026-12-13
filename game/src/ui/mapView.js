// The branching room map: ten floors, named nodes, edges, the road taken in
// gold, reachable rooms pulsing. The boss crowns the top of every act.
import { drawBackdrop } from "../render/actBackdrop.js";
import { drawNode } from "../render/nodeIcon.js";
import { nodeById, reachableNodes } from "../engine/mapGen.js";
import { actInfo } from "../data/acts.js";
import { NODE_TYPES } from "../data/nodeTypes.js";
import { drawTitle } from "./buttons.js";
import { drawProgressRail } from "./progressRail.js";

export function mapNodePos(node, w) {
  const x = w / 2 + (node.lane - 1.5) * 196;
  const y = 682 - (node.floor - 1) * 50;
  return { x, y };
}

export function drawMap(game, ctx, w, h, time, overlay = false) {
  if (!overlay) drawBackdrop(ctx, game.run.act, w, h, time);
  else {
    ctx.fillStyle = "rgba(6,4,10,0.9)";
    ctx.fillRect(0, 60, w, h - 96);
  }
  const run = game.run;
  const info = actInfo(run.act);
  drawTitle(ctx, `ACT ${run.act} — ${info.name.toUpperCase()}`, w / 2, 122, 36, info.accent);
  ctx.fillStyle = "rgba(253,246,227,0.9)";
  ctx.font = "italic 19px Georgia, serif";
  ctx.textAlign = "center";
  ctx.fillText(`"${info.blurb}"  ·  choose your road — every node is named`, w / 2, 152);
  drawProgressRail(game, ctx, 36, 186);

  const reachable = new Set(reachableNodes(run.map, run.currentNodeId).map((n) => n.id));

  // Edges
  for (const node of run.map.nodes) {
    const from = mapNodePos(node, w);
    for (const nextId of node.next) {
      const to = mapNodePos(nodeById(run.map, nextId), w);
      const taken = node.visited && nodeById(run.map, nextId).visited;
      const open = node.id === run.currentNodeId && reachable.has(nextId);
      ctx.strokeStyle = taken ? "#ffd94d" : open ? "rgba(255,217,77,0.85)" : "rgba(253,246,227,0.28)";
      ctx.lineWidth = taken || open ? 4.5 : 2.5;
      ctx.setLineDash(open ? [9, 7] : []);
      ctx.beginPath();
      ctx.moveTo(from.x, from.y);
      ctx.lineTo(to.x, to.y);
      ctx.stroke();
      ctx.setLineDash([]);
    }
  }

  // Nodes
  for (const node of run.map.nodes) {
    const pos = mapNodePos(node, w);
    const state = node.id === run.currentNodeId ? "current"
      : reachable.has(node.id) ? "reachable"
      : node.visited ? "visited" : "locked";
    drawNode(ctx, node, pos.x, pos.y, state, time);
    if (state === "reachable" && !overlay) {
      game.hits.add(pos.x - 34, pos.y - 34, 68, 68, "travel", node.id);
    }
    // Floor number at the left of each row
    if (node.lane === Math.min(...run.map.byFloor[node.floor - 1].map((n) => n.lane))) {
      ctx.fillStyle = "rgba(253,246,227,0.75)";
      ctx.font = "bold 17px Georgia, serif";
      ctx.textAlign = "right";
      ctx.fillText(`F${node.floor}`, w / 2 - 356, pos.y);
    }
  }

  // Legend
  let lx = 36;
  ctx.textAlign = "left";
  ctx.textBaseline = "middle";
  ctx.font = "bold 16px Georgia, serif";
  for (const [kind, info2] of Object.entries(NODE_TYPES)) {
    ctx.fillStyle = info2.color;
    ctx.fillText(`${info2.glyph} ${info2.label}`, lx, h - 58);
    lx += ctx.measureText(`${info2.glyph} ${info2.label}`).width + 30;
  }
  if (overlay) {
    ctx.fillStyle = "#ffd94d";
    ctx.font = "bold 19px Georgia, serif";
    ctx.textAlign = "center";
    ctx.fillText("press M or Esc to return", w / 2, h - 58);
  }
}
