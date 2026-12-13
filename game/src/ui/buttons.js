// Shared buttons: big, numbered where it matters, gold on hover.
import { roundRect } from "./cardView.js";

export function drawButton(game, ctx, x, y, w, h, label, action, data = null, opts = {}) {
  const hovered = game.hoverAction === action && game.hoverData === data;
  const disabled = opts.disabled;
  ctx.fillStyle = disabled ? "rgba(40,36,48,0.9)"
    : hovered ? "rgba(122,92,8,0.97)" : "rgba(24,18,34,0.94)";
  roundRect(ctx, x, y, w, h, 13);
  ctx.fill();
  ctx.strokeStyle = disabled ? "rgba(253,246,227,0.3)" : opts.color || "#ffd94d";
  ctx.lineWidth = hovered && !disabled ? 4 : 2.5;
  ctx.stroke();
  ctx.fillStyle = disabled ? "rgba(253,246,227,0.45)" : "#fdf6e3";
  ctx.font = `bold ${opts.fontSize || 22}px Georgia, serif`;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(label, x + w / 2, y + h / 2 + 1);
  if (!disabled) game.hits.add(x, y, w, h, action, data);
  return { x, y, w, h };
}

export function drawTitle(ctx, text, x, y, size = 44, color = "#fdf6e3") {
  ctx.fillStyle = color;
  ctx.font = `bold ${size}px Georgia, serif`;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.shadowColor = "rgba(0,0,0,0.8)";
  ctx.shadowBlur = 10;
  ctx.fillText(text, x, y);
  ctx.shadowBlur = 0;
}
