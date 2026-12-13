// Map node icons: a coin-like disc with the kind glyph, ringed when the
// node is reachable, filled gold when visited, crowned for the boss.
import { nodeType } from "../data/nodeTypes.js";

export function drawNode(ctx, node, x, y, state, time = 0) {
  const info = nodeType(node.kind);
  const r = node.kind === "boss" ? 30 : node.kind === "elite" ? 24 : 21;
  const pulse = state === "reachable" ? 1 + Math.sin(time * 4) * 0.09 : 1;

  ctx.save();
  ctx.translate(x, y);
  ctx.scale(pulse, pulse);

  if (state === "reachable") {
    ctx.strokeStyle = "#ffd94d";
    ctx.lineWidth = 4;
    ctx.shadowColor = "#ffd94d";
    ctx.shadowBlur = 16;
    ctx.beginPath();
    ctx.arc(0, 0, r + 7, 0, Math.PI * 2);
    ctx.stroke();
    ctx.shadowBlur = 0;
  }

  const grad = ctx.createRadialGradient(-r * 0.3, -r * 0.3, 4, 0, 0, r);
  if (state === "visited") {
    grad.addColorStop(0, "#ffe9a8");
    grad.addColorStop(1, "#b8860b");
  } else if (state === "current") {
    grad.addColorStop(0, "#ffffff");
    grad.addColorStop(1, info.color);
  } else {
    grad.addColorStop(0, "#3a3348");
    grad.addColorStop(1, "#17131f");
  }
  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.arc(0, 0, r, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = info.color;
  ctx.lineWidth = 3;
  ctx.stroke();

  ctx.fillStyle = state === "visited" || state === "current" ? "#241207" : info.color;
  ctx.font = `${node.kind === "boss" ? 30 : 22}px Georgia, serif`;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(info.glyph, 0, 1);

  ctx.restore();

  // Label beside the node, always printed, with a dark halo over edges.
  ctx.font = "bold 14px Georgia, serif";
  ctx.textAlign = "left";
  ctx.textBaseline = "middle";
  ctx.strokeStyle = "rgba(6,4,10,0.9)";
  ctx.lineWidth = 4;
  ctx.strokeText(info.label, x + r + 7, y);
  ctx.fillStyle = state === "reachable" ? "#ffd94d" : "rgba(240,232,216,0.92)";
  ctx.fillText(info.label, x + r + 7, y);
  return r;
}
