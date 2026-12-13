// Act progress rail: ten floor pips for the current act with the boss pip
// crowned, and the run percentage — "≥75% through the run" made visible.
import { nodeById } from "../engine/mapGen.js";
import { TOTAL_FLOORS } from "../data/acts.js";

export function runProgressPct(run) {
  return Math.min(100, Math.round((run.floorsTotal / TOTAL_FLOORS) * 100));
}

export function drawProgressRail(game, ctx, x, y) {
  const run = game.run;
  const node = run.currentNodeId !== null ? nodeById(run.map, run.currentNodeId) : null;
  const floor = node ? node.floor : 0;
  ctx.textAlign = "left";
  ctx.textBaseline = "middle";
  ctx.fillStyle = "#fdf6e3";
  ctx.font = "bold 16px Georgia, serif";
  ctx.fillText(`ACT ${run.act}/4`, x, y);
  for (let f = 1; f <= 10; f++) {
    const px = x + 74 + (f - 1) * 26;
    ctx.beginPath();
    ctx.arc(px, y, f === 10 ? 11 : 8, 0, Math.PI * 2);
    ctx.fillStyle = f < floor ? "#ffd94d" : f === floor ? "#ffffff" : "rgba(253,246,227,0.25)";
    ctx.fill();
    if (f === 10) {
      ctx.fillStyle = "#ff3d7e";
      ctx.font = "bold 15px Georgia, serif";
      ctx.textAlign = "center";
      ctx.fillText("♛", px, y + 1);
      ctx.textAlign = "left";
    }
  }
  ctx.fillStyle = "#ffd94d";
  ctx.font = "bold 18px Georgia, serif";
  ctx.fillText(`RUN ${runProgressPct(run)}%`, x + 74 + 10 * 26 + 8, y);
}
