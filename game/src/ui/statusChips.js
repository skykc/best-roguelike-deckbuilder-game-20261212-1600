// Status chips: Burn/Poison/Weak/Vulnerable with stack numbers, plus
// Strength and Block, in a row under each combatant.
import { statusChips } from "../engine/statusEffects.js";
import { roundRect } from "./cardView.js";

export function drawStatusChips(ctx, combatant, x, y) {
  const chips = statusChips(combatant.status);
  if (combatant.strength) chips.unshift({ label: `▲ STR ${combatant.strength}`, color: "#ffd94d" });
  if (combatant.block) chips.unshift({ label: `🛡 ${combatant.block}`, color: "#6fc3ff" });
  if (chips.length === 0) return 0;
  ctx.font = "bold 16px Georgia, serif";
  const widths = chips.map((c) => ctx.measureText(c.label).width + 20);
  const total = widths.reduce((a, b) => a + b, 0) + (chips.length - 1) * 7;
  let cx = x - total / 2;
  chips.forEach((chip, i) => {
    ctx.fillStyle = "rgba(8,5,12,0.92)";
    roundRect(ctx, cx, y, widths[i], 30, 8);
    ctx.fill();
    ctx.strokeStyle = chip.color;
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.fillStyle = chip.color;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(chip.label, cx + widths[i] / 2, y + 16);
    cx += widths[i] + 7;
  });
  return 30;
}
