// Callouts: the counted combo chain banner and transient announcements.
// "EMBER CHAIN ×3 +10" and the combined toll banner live here, huge and
// offset left so they never cover the boss intent badge.
import { chainLabel } from "../engine/chainCombo.js";
import { suitOf } from "../data/cards/suitInfo.js";
import { roundRect } from "./cardView.js";

export function drawChainBanner(game, ctx, w) {
  const combat = game.combat;
  if (!combat) return;
  const extra = combat.totals.chainBonus + combat.powers.chainBonus;
  const label = chainLabel(combat.chain, extra);
  const tollPaid = game.run.stats.tollPaid;
  const y = 128;
  const cx = w / 2 - 170;

  ctx.textBaseline = "middle";
  if (label) {
    const suit = suitOf({ suit: combat.chain.suit });
    ctx.font = "bold 40px Georgia, serif";
    const tw = ctx.measureText(label).width + 56;
    ctx.fillStyle = "rgba(8,5,12,0.92)";
    roundRect(ctx, cx - tw / 2, y - 32, tw, 64, 16);
    ctx.fill();
    ctx.strokeStyle = suit.gem;
    ctx.lineWidth = 4.5;
    ctx.shadowColor = suit.gem;
    ctx.shadowBlur = 16;
    ctx.stroke();
    ctx.shadowBlur = 0;
    ctx.fillStyle = suit.gem;
    ctx.textAlign = "center";
    ctx.fillText(label, cx, y + 2);
  }
  // Combined toll banner: tokens held, toll paid in blood, and the spend
  // price — one clickable counted line under the chain banner.
  {
    const canSpend = combat.toll >= 3;
    ctx.font = "bold 24px Georgia, serif";
    const text = `✚ TOLL ${combat.toll} · TOLL PAID ${tollPaid} · 3→+1⚡ draw [T]`;
    const tw = ctx.measureText(text).width + 44;
    const ty = label ? y + 60 : y;
    ctx.fillStyle = canSpend ? "rgba(80,58,6,0.95)" : "rgba(8,5,12,0.92)";
    roundRect(ctx, cx - tw / 2, ty - 25, tw, 50, 13);
    ctx.fill();
    ctx.strokeStyle = "#ffd94d";
    ctx.lineWidth = canSpend ? 4 : 3;
    ctx.stroke();
    ctx.fillStyle = "#ffd94d";
    ctx.textAlign = "center";
    ctx.fillText(text, cx, ty + 1);
    game.hits.add(cx - tw / 2, ty - 25, tw, 50, "spend-toll");
  }
}

export function drawCallout(game, ctx, w, now) {
  if (!game.combat || !game.combat.callout) return;
  if (now > game.combat.calloutUntil) return;
  const text = game.combat.callout;
  ctx.font = "bold 30px Georgia, serif";
  const tw = ctx.measureText(text).width + 48;
  const y = 292;
  ctx.fillStyle = "rgba(8,5,12,0.93)";
  roundRect(ctx, w / 2 - tw / 2, y - 28, tw, 56, 14);
  ctx.fill();
  ctx.strokeStyle = "#ffd94d";
  ctx.lineWidth = 3.5;
  ctx.stroke();
  ctx.fillStyle = "#fdf6e3";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(text, w / 2, y + 1);
}
