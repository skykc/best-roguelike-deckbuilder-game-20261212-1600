// Emberledger — chain one suit, break it, and the toll pays you back.
// A roguelike deckbuilder: Tessa Quill walks the Cinder Causeway through four
// acts of branching rooms, drafting cards and relics, reading numbered enemy
// intents, and paying the Ninth Toll in full.
import { createRun, startAct, cardInstance } from "./engine/runState.js";
import { startCombat } from "./engine/combatState.js";
import { playCard, retarget } from "./engine/playCard.js";
import { endPlayerTurn } from "./engine/enemyTurn.js";
import { spendToll } from "./engine/chainCombo.js";
import { drawCards } from "./engine/deckPiles.js";
import { combatRewards, treasureRewards } from "./engine/rewards.js";
import { grantRelic } from "./engine/relicHooks.js";
import { drinkPotion } from "./engine/potionRules.js";
import { resolveEvent } from "./engine/eventRules.js";
import { doRest, doForge, doStudy } from "./engine/restRules.js";
import { stockShop, buyCard, buyRelic, buyPotion, removeCardAt } from "./engine/shopRules.js";
import { nodeById } from "./engine/mapGen.js";
import { scoreBreakdown } from "./engine/scoreRun.js";
import { EVENTS } from "./data/events.js";
import { pick } from "./core/rng.js";
import { setupShot } from "./core/shotStates.js";
import { bindKeyboard } from "./core/inputKeyboard.js";
import { bindMouse } from "./core/inputMouse.js";
import { recordRun } from "./core/saveRun.js";
import { hudBarHtml } from "./ui/hudBar.js";
import { footerStripHtml } from "./ui/footerStrip.js";
import { titleHtml } from "./ui/titleView.js";
import { combatHtml } from "./ui/combatView.js";
import { mapHtml } from "./ui/mapView.js";
import { draftHtml } from "./ui/draftView.js";
import { shopHtml } from "./ui/shopView.js";
import { eventHtml } from "./ui/eventView.js";
import { restHtml } from "./ui/restView.js";
import { deckHtml } from "./ui/deckView.js";
import { victoryHtml } from "./ui/victoryView.js";
import { cardHtml } from "./ui/cardView.js";
import { shakeClass } from "./render/screenShake.js";
import { playCardSound, chainBreakSound } from "./audio/cardSounds.js";
import { hitSound, hurtSound, killSound, blockSound } from "./audio/hitSounds.js";
import { clickSound, coinSound, tollBellSound, victorySound, defeatSound, endTurnSound } from "./audio/uiSounds.js";
import { setMuted, isMuted } from "./audio/audioEngine.js";
import { startDrone } from "./audio/ambientDrone.js";

const params = new URLSearchParams(location.search);
const seed = Number(params.get("seed")) || Math.floor(Math.random() * 1e9);
let G = { screen: "title", run: null, combat: null, rewards: null, shop: null, event: null,
  eventResult: null, restMode: null, message: "", overlay: null, ascension: 0, won: false, shake: "" };

if (params.get("shot")) {
  G = { ...G, ...setupShot(params.get("shot"), seed) };
}

const root = document.getElementById("app");

function render() {
  const { run, combat } = G;
  let body = "";
  if (G.screen === "title" || !run) body = titleHtml({ ascension: G.ascension });
  else if (G.overlay === "deck") body = deckHtml(run);
  else if (G.overlay === "map") body = mapHtml(run, { readOnly: true }) +
    `<button class="skip-btn" data-action="close-overlay">Close map <small>(Esc)</small></button>`;
  else if (G.screen === "combat") body = combatHtml(run, combat, G.shake);
  else if (G.screen === "map") body = mapHtml(run);
  else if (G.screen === "draft") body = draftHtml(run, G.rewards);
  else if (G.screen === "shop") body = shopHtml(run, G.shop, G.message);
  else if (G.screen === "event") body = eventHtml(run, G.event, G.eventResult);
  else if (G.screen === "rest") body = restHtml(run, G.restMode, G.message);
  else if (G.screen === "treasure") body = `<section class="event-screen"><h2>🧰 TREASURE</h2>
    <p class="event-story">${G.message}</p>
    <button class="skip-btn" data-action="leave-node">Back to the road → map</button></section>`;
  else if (G.screen === "victory" || G.screen === "defeat") body = victoryHtml(run, G.won);
  root.innerHTML = `${run && G.screen !== "title" ? hudBarHtml(run, combat, { muted: isMuted() }) : ""}
    <main class="screen">${body}</main>${footerStripHtml()}`;
  G.shake = "";
  if (params.get("shot")) window.__shotReady = true;
}

function newRun() {
  G.run = createRun(seed + Math.floor(Math.random() * 100000), G.ascension);
  G.combat = null; G.overlay = null; G.message = "";
  G.screen = "map";
  tollBellSound();
  startDrone(1);
  render();
}

function travel(nodeId) {
  const run = G.run;
  const node = nodeById(run.map, nodeId);
  if (!node) return;
  node.visited = true;
  run.nodeId = nodeId;
  run.stats.floors += 1;
  G.message = "";
  clickSound();
  if (["combat", "elite", "boss"].includes(node.type)) {
    G.combat = startCombat(run, node.type);
    G.screen = "combat";
  } else if (node.type === "shop") {
    G.shop = stockShop(run); G.screen = "shop";
  } else if (node.type === "event") {
    G.event = pick(run.rng, EVENTS); G.eventResult = null; G.screen = "event";
  } else if (node.type === "rest") {
    G.restMode = null; G.screen = "rest";
  } else if (node.type === "treasure") {
    const t = treasureRewards(run);
    if (t.relic) grantRelic(run, t.relic.name);
    G.message = `A toll chest, unguarded: +🪙 ${t.gold} gold${t.relic ? ` and the relic ${t.relic.icon} ${t.relic.name} (${t.relic.desc})` : ""}.`;
    coinSound();
    G.screen = "treasure";
  }
  render();
}

function afterCombat() {
  const run = G.run;
  if (run.hp <= 0) {
    G.won = false; G.screen = "defeat";
    recordRun(scoreBreakdown(run).total, false);
    defeatSound();
    render();
    return;
  }
  const wasBoss = G.combat.nodeType === "boss";
  G.rewards = combatRewards(run, G.combat);
  if (G.rewards.relic) grantRelic(run, G.rewards.relic.name);
  G.pendingBoss = wasBoss;
  G.screen = "draft";
  coinSound();
  render();
}

function leaveDraft() {
  const run = G.run;
  G.combat = null;
  if (G.pendingBoss) {
    G.pendingBoss = false;
    if (run.act >= 4) {
      G.won = true; G.screen = "victory";
      recordRun(scoreBreakdown(run).total, true);
      victorySound();
      render();
      return;
    }
    startAct(run, run.act + 1);
    run.hp = Math.min(run.maxHp, run.hp + Math.round(run.maxHp * 0.4));
    startDrone(run.act);
    tollBellSound();
  }
  G.screen = "map";
  render();
}

function doPlayCard(index) {
  if (G.screen !== "combat" || !G.combat || G.combat.over) return;
  const before = G.combat.enemies.map((e) => e.hp);
  const result = playCard(G.run, G.combat, index);
  if (!result) return;
  playCardSound(result.card.def.suit, G.combat.chain.count);
  if (result.chain.tollPaid > 0) chainBreakSound(result.chain.tollPaid);
  const dealt = before.reduce((s, hp, i) => s + Math.max(0, hp - G.combat.enemies[i].hp), 0);
  if (dealt > 0) hitSound(dealt);
  if (result.card.def.block > 0) blockSound();
  if (G.combat.enemies.some((e, i) => before[i] > 0 && e.hp <= 0)) killSound();
  G.shake = shakeClass(dealt);
  render();
  if (G.combat.over) setTimeout(afterCombat, 650);
}

function doEndTurn() {
  if (G.screen !== "combat" || !G.combat || G.combat.over) return;
  const hpBefore = G.run.hp;
  const outcome = endPlayerTurn(G.run, G.combat);
  endTurnSound();
  if (G.run.hp < hpBefore) { hurtSound(hpBefore - G.run.hp); G.shake = shakeClass(hpBefore - G.run.hp); }
  render();
  if (outcome !== "continue") setTimeout(afterCombat, 650);
}

function handleAction(action, data) {
  const run = G.run;
  switch (action) {
    case "new-run": newRun(); break;
    case "asc-up": G.ascension = Math.min(10, G.ascension + 1); clickSound(); render(); break;
    case "asc-down": G.ascension = Math.max(0, G.ascension - 1); clickSound(); render(); break;
    case "travel": travel(data.id); break;
    case "play-card": doPlayCard(Number(data.i)); break;
    case "target": if (G.combat) { retarget(G.combat, Number(data.i)); clickSound(); render(); } break;
    case "end-turn": doEndTurn(); break;
    case "spend-toll":
      if (G.combat && spendToll(G.combat)) {
        drawCards(run, G.combat, G.combat.pendingDraw); G.combat.pendingDraw = 0;
        G.combat.callout = "TOLL SPENT: +1 ⚡, DRAW 1";
        tollBellSound(); render();
      }
      break;
    case "potion":
      if (G.combat && drinkPotion(run, G.combat, Number(data.i))) {
        coinSound(); render();
        if (G.combat.over) setTimeout(afterCombat, 650);
      }
      break;
    case "draft-pick": {
      const def = G.rewards.draft[Number(data.i)];
      run.deck.push(cardInstance(def.name));
      clickSound(); leaveDraft();
      break;
    }
    case "draft-skip": leaveDraft(); break;
    case "buy-card": G.message = buyCard(run, G.shop, Number(data.i)) ?? "Not enough gold."; coinSound(); render(); break;
    case "buy-relic": G.message = buyRelic(run, G.shop) ?? "Not enough gold."; coinSound(); render(); break;
    case "buy-potion": G.message = buyPotion(run, G.shop, Number(data.i)) ?? "Not enough gold."; coinSound(); render(); break;
    case "shop-remove-mode": G.overlay = "remove"; G.screen = "shop"; renderRemovePicker(); break;
    case "remove-pick": G.message = removeCardAt(run, G.shop, Number(data.i)) ?? "Not enough gold."; G.overlay = null; render(); break;
    case "event-choice": {
      const code = G.event[Number(data.i) === 0 ? 3 : 5];
      G.eventResult = resolveEvent(run, code);
      if (run.hp <= 0) { G.won = false; G.screen = "defeat"; }
      coinSound(); render();
      break;
    }
    case "rest-mend": G.message = doRest(run); G.screen = "map"; render(); break;
    case "rest-forge": G.restMode = "forge"; render(); break;
    case "rest-back": G.restMode = null; render(); break;
    case "forge-pick": G.message = doForge(run, Number(data.i)); G.restMode = null; G.screen = "map"; render(); break;
    case "rest-study": G.message = doStudy(run); G.screen = "map"; render(); break;
    case "leave-node": G.screen = "map"; G.message = ""; render(); break;
    case "toggle-deck": G.overlay = G.overlay === "deck" ? null : "deck"; render(); break;
    case "toggle-map": G.overlay = G.overlay === "map" ? null : "map"; render(); break;
    case "toggle-mute": setMuted(!isMuted()); render(); break;
    case "close-overlay": G.overlay = null; render(); break;
    default: break;
  }
}

function renderRemovePicker() {
  const run = G.run;
  root.innerHTML = `${hudBarHtml(run, null, { muted: isMuted() })}
    <main class="screen"><section class="deck-screen">
    <h2>🔥 BURN A CARD — 🪙 ${G.shop.removalPrice}</h2>
    <p class="screen-sub">Pick one of ${run.deck.length} cards to remove forever. You carry 🪙 ${run.gold}.</p>
    <div class="deck-grid">${run.deck.map((card, i) =>
      `<div data-action="remove-pick" data-i="${i}">${cardHtmlSafe(card)}</div>`).join("")}</div>
    <button class="skip-btn" data-action="close-overlay">Cancel</button></section></main>${footerStripHtml()}`;
}
function cardHtmlSafe(card) { return cardHtml(card, { cls: "small-card" }); }

bindMouse(root, handleAction);
bindKeyboard((action) => {
  if (action.type === "number") {
    if (G.screen === "combat") doPlayCard(action.index);
    else if (G.screen === "draft" && action.index < 3) handleAction("draft-pick", { i: action.index });
    else if (G.screen === "event" && action.index < 2) handleAction("event-choice", { i: action.index });
    else if (G.screen === "rest" && !G.restMode) {
      handleAction(["rest-mend", "rest-forge", "rest-study"][action.index] ?? "", {});
    }
  } else if (action.type.startsWith("potion-")) {
    handleAction("potion", { i: Number(action.type.slice(7)) });
  } else if (action.type === "confirm") {
    if (G.screen === "title") newRun();
  } else {
    handleAction(action.type, {});
  }
});

render();
window.__emberledger = { get state() { return G; }, playCard: doPlayCard, endTurn: doEndTurn, travel, newRun };
