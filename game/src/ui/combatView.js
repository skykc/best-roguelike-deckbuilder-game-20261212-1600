// Combat screen assembly: backdrop, hero, foes with intents, chain banner,
// energy orb, toll purse, piles, hand, end-turn button, log, progress.
import { drawBackdrop } from "../render/actBackdrop.js";
import { drawHeroView } from "./heroView.js";
import { drawEnemyView, enemyPositions } from "./enemyView.js";
import { drawHand } from "./handView.js";
import { drawEnergyOrb } from "./energyOrb.js";
import { drawAllPiles } from "./pileCounters.js";
import { drawChainBanner, drawCallout } from "./calloutLayer.js";
import { drawCombatLog } from "./combatLog.js";
import { runProgressPct } from "./progressRail.js";
import { drawButton } from "./buttons.js";
import { intentTotalDamage } from "../data/enemies/intentTables.js";
import { currentIntent } from "../engine/enemyIntents.js";

export function drawCombat(game, ctx, w, h, time) {
  drawBackdrop(ctx, game.run.act, w, h, time);
  drawCombatLog(game, ctx);
  drawHeroView(game, ctx, time);

  const positions = enemyPositions(game.combat.enemies.length, w);
  game.combat.enemies.forEach((enemy, i) => {
    drawEnemyView(game, ctx, enemy, i, positions[i], time);
  });

  drawChainBanner(game, ctx, w);
  drawCallout(game, ctx, w, performance.now());
  // Run progress chip, top-right under the relic bar.
  ctx.textAlign = "right";
  ctx.textBaseline = "middle";
  ctx.font = "bold 20px Georgia, serif";
  ctx.fillStyle = "#ffd94d";
  ctx.fillText(`ACT ${game.run.act}/4 · RUN ${runProgressPct(game.run)}%`, w - 24, 122);

  // Incoming damage total: the planning number.
  const incoming = game.combat.enemies
    .filter((e) => e.hp > 0)
    .reduce((sum, e) => sum + intentTotalDamage(currentIntent(e), e.strength), 0);
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.font = "bold 21px Georgia, serif";
  ctx.fillStyle = incoming > game.combat.playerBlock ? "#ff5a4d" : "#9be15d";
  ctx.fillText(
    `INCOMING ${incoming} vs BLOCK ${game.combat.playerBlock} · TURN ${game.combat.turn}`,
    w / 2 - 170, 240);

  drawAllPiles(game, ctx, w);
  drawEnergyOrb(game, ctx, 74, 686);
  drawHand(game, ctx, w);
  drawButton(game, ctx, 14, 314, 172, 60, "END TURN [E]", "end-turn", null, { color: "#ff7a2f", fontSize: 20 });
  drawButton(game, ctx, 14, 256, 172, 50, "🗺 MAP [M]", "toggle-map", null, { fontSize: 19 });
}
