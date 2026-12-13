// Relic bar: every owned relic as a named chip with its counted effect.
// The count is printed too — "RELICS 9/52" — so collection depth is visible.
import { relicById } from "../data/relics/allRelics.js";
import { SCALE } from "../data/scaleStrip.js";
import { roundRect } from "./cardView.js";

export function drawRelicBar(game, ctx, w) {
  const run = game.run;
  const y = 66;
  ctx.textBaseline = "middle";
  ctx.textAlign = "left";
  ctx.fillStyle = "#ffd94d";
  ctx.font = "bold 18px Georgia, serif";
  ctx.fillText(`RELICS ${run.relics.length}/${SCALE.relics}`, 16, y + 17);

  let x = 150;
  const maxChips = 9;
  let shown = 0;
  run.relics.slice(0, maxChips).forEach((id, i) => {
    const relic = relicById(id);
    const label = `${relic.icon} ${relic.name}`;
    ctx.font = "bold 15px Georgia, serif";
    const chipW = ctx.measureText(label).width + 22;
    if (x + chipW > w - 110) return;
    shown += 1;
    const hovered = game.hoverAction === "relic-chip" && game.hoverData === i;
    ctx.fillStyle = hovered ? "rgba(122,92,8,0.95)" : "rgba(24,18,34,0.9)";
    roundRect(ctx, x, y, chipW, 34, 9);
    ctx.fill();
    ctx.strokeStyle = relic.rarity === "boss" ? "#ff3d7e" : relic.rarity === "rare" ? "#ffd94d" : "rgba(253,246,227,0.5)";
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.fillStyle = "#fdf6e3";
    ctx.fillText(label, x + 11, y + 18);
    game.hits.add(x, y, chipW, 34, "relic-chip", i);
    x += chipW + 8;
  });
  if (run.relics.length > shown) {
    ctx.fillStyle = "#fdf6e3";
    ctx.font = "bold 16px Georgia, serif";
    ctx.fillText(`+${run.relics.length - shown} more`, x + 4, y + 18);
  }

  // Hover tooltip with the exact effect.
  if (game.hoverAction === "relic-chip" && game.hoverData !== null) {
    const relic = relicById(run.relics[game.hoverData]);
    if (relic) {
      ctx.font = "bold 17px Georgia, serif";
      const text = `${relic.name} — ${relic.text}`;
      const tw = ctx.measureText(text).width + 28;
      ctx.fillStyle = "rgba(8,5,12,0.96)";
      roundRect(ctx, 150, y + 42, tw, 38, 9);
      ctx.fill();
      ctx.strokeStyle = "#ffd94d";
      ctx.stroke();
      ctx.fillStyle = "#fdf6e3";
      ctx.fillText(text, 164, y + 62);
    }
  }
}
