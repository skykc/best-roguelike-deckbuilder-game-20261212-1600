// EMBERLEDGER — 136 cards, 44 foes, 8 bosses, 52 relics, 4 acts.
// Every card you burn is written in the ledger. Main orchestrator: screens,
// dispatch, the render loop, and the glue between engine and views.
import { HitRegions } from "./core/hitRegions.js";
import { attachMouse } from "./core/inputMouse.js";
import { attachKeyboard } from "./core/inputKeyboard.js";
import { loadBest, recordRun } from "./core/saveRun.js";
import { shotState } from "./core/shotStates.js";
import { newRun, advanceAct, gainRelic } from "./engine/runState.js";
import { startCombat } from "./engine/combatState.js";
import { playCardAt, spendToll } from "./engine/playCard.js";
import { endTurn } from "./engine/enemyTurn.js";
import { combatRewards, unownedRelic } from "./engine/rewards.js";
import { draftOffers } from "./engine/draftRules.js";
import { applyRest, forgeRemove } from "./engine/restRules.js";
import { rollShop } from "./engine/shopRules.js";
import { rollEvent, applyEventChoice } from "./engine/eventRules.js";
import { drinkPotion } from "./engine/potionRules.js";
import { travelTo } from "./engine/travelRules.js";
import { liveScore } from "./engine/scoreRun.js";
import { AudioEngine } from "./audio/audioEngine.js";
import { AmbientDrone } from "./audio/ambientDrone.js";
import { cardSound, draftSound } from "./audio/cardSounds.js";
import { hitSound, deathSound, victorySound } from "./audio/hitSounds.js";
import { uiClick, travelSound, coinSound, tollBell } from "./audio/uiSounds.js";
import { Particles } from "./render/particles.js";
import { shakeOffset, decayShake } from "./render/screenShake.js";
import { drawHudBar } from "./ui/hudBar.js";
import { drawRelicBar } from "./ui/relicBar.js";
import { drawFooterStrip } from "./ui/footerStrip.js";
import { drawTitleScreen } from "./ui/titleView.js";
import { drawCombat } from "./ui/combatView.js";
import { drawMap } from "./ui/mapView.js";
import { drawDraft } from "./ui/draftView.js";
import { drawRest } from "./ui/restView.js";
import { drawEvent } from "./ui/eventView.js";
import { drawShop } from "./ui/shopView.js";
import { drawVictory } from "./ui/victoryView.js";
import { drawDeckOverlay } from "./ui/deckView.js";
import { drawHelpOverlay } from "./ui/helpView.js";
import { Floaters } from "./ui/damageNumbers.js";
import { enemyPositions } from "./ui/enemyView.js";
import { HERO_POS } from "./ui/heroView.js";
import { cardById } from "./data/cards/allCards.js";
import { relicById } from "./data/relics/allRelics.js";
import { gainPotion } from "./engine/runState.js";

const W = 1280;
const H = 800;

class Emberledger {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext("2d");
    this.hits = new HitRegions();
    this.hover = { x: -99, y: -99 };
    this.hoverAction = null;
    this.hoverData = null;
    this.best = loadBest();
    this.ascension = 0;
    this.overlay = null;
    this.floaters = new Floaters();
    this.particles = new Particles();
    this.heroFlash = 0;
    this.recorded = false;

    const audio = new AudioEngine();
    this.audio = audio;
    this.drone = new AmbientDrone(audio);
    this.sound = {
      card: (suit) => cardSound(audio, suit),
      hit: () => { hitSound(audio); this.heroFlash = 0.25; },
      ui: () => uiClick(audio),
    };

    const params = new URLSearchParams(location.search);
    const seed = Number(params.get("seed")) || Math.floor(Math.random() * 1e9);
    this.seed = seed;
    const shot = params.get("shot");
    const staged = shot ? shotState(shot, seed) : null;
    if (staged) {
      this.run = staged.run;
      this.combat = staged.combat;
      this.screen = staged.screen;
      this.shotMode = true;
    } else {
      this.run = newRun(seed, 0);
      this.combat = null;
      this.screen = "title";
      this.shotMode = false;
    }
    this.reward = null;
    this.shop = null;
    this.event = null;
    this.eventResult = null;
    this.forging = false;
    this.removing = false;

    attachMouse(canvas, this);
    attachKeyboard(this);
    this.lastTime = performance.now();
    this.frames = 0;
    requestAnimationFrame((t) => this.frame(t));
  }

  // ---- helpers used by engine modules ----
  log(line) {
    if (this.combat) {
      this.combat.log.push(line);
      if (this.combat.log.length > 30) this.combat.log.shift();
    }
  }

  callout(text) {
    if (this.combat) {
      this.combat.callout = text;
      this.combat.calloutUntil = performance.now() + 2200;
    }
  }

  addFloater(enemy, text, color) {
    if (enemy) {
      const idx = this.combat.enemies.indexOf(enemy);
      const pos = enemyPositions(this.combat.enemies.length, W)[idx] || { x: 900, y: 300 };
      this.floaters.add(pos.x, pos.y - 90, text, color);
      this.particles.burst(pos.x, pos.y - 30, color, 14);
    } else {
      this.floaters.add(HERO_POS.x, HERO_POS.y - 120, text, color);
    }
  }

  afterAction() {
    if (!this.combat || this.combat.over) return;
    if (this.run.hp <= 0) {
      this.combat.over = true;
      this.finishRun(false);
      return;
    }
    if (this.combat.enemies.every((e) => e.hp <= 0)) {
      this.combat.over = true;
      this.combat.won = true;
      this.reward = combatRewards(this);
      if (this.reward.relicId) gainRelic(this.run, this.reward.relicId);
      draftSound(this.audio);
      coinSound(this.audio);
      this.screen = "draft";
    }
  }

  finishRun(won) {
    this.run.won = won;
    this.run.finished = true;
    this.screen = "victory";
    if (won) victorySound(this.audio);
    else deathSound(this.audio);
    if (!this.recorded && !this.shotMode) {
      this.recorded = true;
      this.best = recordRun(this.best, liveScore(this.run), won, this.run.ascension);
    }
  }

  startNewRun() {
    this.seed = Math.floor(Math.random() * 1e9);
    this.run = newRun(this.seed, this.ascension);
    this.combat = null;
    this.reward = null;
    this.overlay = null;
    this.recorded = false;
    this.screen = "map";
    this.drone.setAct(1);
    travelSound(this.audio);
  }

  openRoom(node) {
    this.forging = false;
    this.removing = false;
    this.eventResult = null;
    if (node.kind === "combat" || node.kind === "elite" || node.kind === "boss") {
      this.combat = startCombat(this.run, node.kind);
      this.screen = "combat";
      if (node.kind === "boss") tollBell(this.audio);
    } else if (node.kind === "rest") {
      this.screen = "rest";
    } else if (node.kind === "shop") {
      this.shop = rollShop(this.run);
      this.screen = "shop";
    } else if (node.kind === "event") {
      this.event = rollEvent(this.run);
      this.screen = "event";
    } else if (node.kind === "treasure") {
      const relicId = unownedRelic(this.run, ["common", "uncommon", "rare"]);
      if (relicId) gainRelic(this.run, relicId);
      this.reward = {
        gold: 0, healed: 0, relicId, potionId: null,
        offers: draftOffers(this.run.rng, "elite"), kind: "treasure",
      };
      this.screen = "draft";
    }
    this.drone.setAct(this.run.act);
  }

  afterDraft() {
    const kind = this.reward ? this.reward.kind : "combat";
    this.reward = null;
    this.combat = null;
    if (kind === "boss") {
      if (this.run.act >= 4) {
        this.finishRun(true);
        return;
      }
      advanceAct(this.run);
      this.drone.setAct(this.run.act);
    }
    this.screen = "map";
  }

  // ---- input dispatch ----
  dispatch(action, data = null) {
    this.audio.wake();
    if (this.overlay) {
      if (action === "close-overlay" || action === "toggle-deck" ||
          action === "toggle-map" || action === "toggle-help") {
        this.overlay = null;
        uiClick(this.audio);
      }
      return;
    }
    switch (action) {
      case "new-run": this.startNewRun(); break;
      case "toggle-help": this.overlay = "help"; uiClick(this.audio); break;
      case "toggle-deck": if (this.screen !== "title") this.overlay = "deck"; break;
      case "toggle-map": if (this.screen === "combat") this.overlay = "map"; break;
      case "close-overlay": break;
      case "ascension-up": this.ascension = Math.min(10, this.best.ascensionUnlocked, this.ascension + 1); uiClick(this.audio); break;
      case "ascension-down": this.ascension = Math.max(0, this.ascension - 1); uiClick(this.audio); break;
      case "travel": {
        if (this.screen !== "map") break;
        const node = travelTo(this.run, data);
        if (node) { travelSound(this.audio); this.openRoom(node); }
        break;
      }
      case "play-card": if (this.screen === "combat") playCardAt(this, data); break;
      case "play-card-index":
        if (this.screen === "combat") playCardAt(this, data);
        else if (this.screen === "draft" && data < 3) this.dispatch("draft-pick", data);
        else if (this.screen === "event" && data < 2) this.dispatch("event-choice", data === 0 ? "a" : "b");
        break;
      case "target-enemy": {
        if (this.screen !== "combat") break;
        const hand = this.combat.piles.hand;
        const idx = hand.findIndex((id) => {
          const card = cardById(id);
          return this.combat.energy >= card.cost && (card.dmg || card.burn || card.poison || card.weak || card.vuln) && !card.all;
        });
        if (idx >= 0) playCardAt(this, idx, data);
        break;
      }
      case "end-turn": if (this.screen === "combat") endTurn(this); break;
      case "spend-toll": if (this.screen === "combat") spendToll(this); break;
      case "drink-potion": if (this.screen === "combat") drinkPotion(this, data); break;
      case "draft-pick": {
        if (this.screen !== "draft") break;
        const cardId = this.reward.offers[data];
        if (cardId) {
          this.run.deck.push(cardId);
          draftSound(this.audio);
        }
        this.afterDraft();
        break;
      }
      case "draft-skip": if (this.screen === "draft") this.afterDraft(); break;
      case "rest-mend": applyRest(this); uiClick(this.audio); this.screen = "map"; break;
      case "rest-forge-open": this.forging = true; uiClick(this.audio); break;
      case "rest-forge-close": this.forging = false; break;
      case "rest-forge-pick": forgeRemove(this, data); this.forging = false; this.screen = "map"; break;
      case "event-choice": {
        if (this.screen !== "event" || this.eventResult) break;
        const choice = data === "a" ? this.event.a : this.event.b;
        this.eventResult = applyEventChoice(this, choice);
        coinSound(this.audio);
        if (this.run.hp <= 0) this.finishRun(false);
        break;
      }
      case "shop-card": {
        const item = this.shop.cards[data];
        if (item && !item.sold && this.run.gold >= item.price) {
          this.run.gold -= item.price;
          item.sold = true;
          this.run.deck.push(item.cardId);
          coinSound(this.audio);
        }
        break;
      }
      case "shop-relic": {
        const item = this.shop.relics[data];
        if (item && !item.sold && this.run.gold >= item.price) {
          this.run.gold -= item.price;
          item.sold = true;
          gainRelic(this.run, item.relicId);
          coinSound(this.audio);
        }
        break;
      }
      case "shop-potion": {
        const item = this.shop.potions[data];
        if (item && !item.sold && this.run.gold >= item.price && gainPotion(this.run, item.potionId)) {
          this.run.gold -= item.price;
          item.sold = true;
          coinSound(this.audio);
        }
        break;
      }
      case "shop-remove-open": this.removing = true; break;
      case "shop-remove-close": this.removing = false; break;
      case "shop-remove-pick": {
        if (this.run.gold >= this.shop.removalPrice) {
          this.run.gold -= this.shop.removalPrice;
          this.run.removals += 1;
          forgeRemove(this, data);
          this.shop = rollShop(this.run);
          coinSound(this.audio);
        }
        this.removing = false;
        break;
      }
      case "leave-room": this.screen = "map"; travelSound(this.audio); break;
      case "confirm":
        if (this.screen === "title" || this.screen === "victory") this.startNewRun();
        else if (this.screen === "combat") endTurn(this);
        break;
      default: break;
    }
  }

  // ---- render loop ----
  frame(now) {
    const dt = Math.min(0.05, (now - this.lastTime) / 1000);
    this.lastTime = now;
    const time = now / 1000;
    const ctx = this.ctx;

    if (this.combat) {
      this.combat.shake = decayShake(this.combat.shake, dt);
      for (const e of this.combat.enemies) e.flash = Math.max(0, e.flash - dt * 4);
    }
    this.heroFlash = Math.max(0, this.heroFlash - dt);
    this.floaters.update(dt);
    this.particles.update(dt);

    this.hits.clear();
    ctx.save();
    if (this.combat && this.combat.shake > 0) {
      const off = shakeOffset(this.combat.shake, time);
      ctx.translate(off.x, off.y);
    }

    if (this.screen === "title") drawTitleScreen(this, ctx, W, H, time);
    else if (this.screen === "map") drawMap(this, ctx, W, H, time);
    else if (this.screen === "combat") drawCombat(this, ctx, W, H, time);
    else if (this.screen === "draft") drawDraft(this, ctx, W, H, time);
    else if (this.screen === "rest") drawRest(this, ctx, W, H, time);
    else if (this.screen === "event") drawEvent(this, ctx, W, H, time);
    else if (this.screen === "shop") drawShop(this, ctx, W, H, time);
    else if (this.screen === "victory") drawVictory(this, ctx, W, H, time);

    this.particles.draw(ctx);
    this.floaters.draw(ctx);
    ctx.restore();

    if (this.screen !== "title") {
      drawHudBar(this, ctx, W);
      drawRelicBar(this, ctx, W);
    }
    if (this.overlay === "deck") drawDeckOverlay(this, ctx, W, H);
    else if (this.overlay === "map") drawMap(this, ctx, W, H, time, true);
    else if (this.overlay === "help") drawHelpOverlay(this, ctx, W, H);
    drawFooterStrip(ctx, W, H);

    this.frames += 1;
    if (this.frames === 12) window.__shotReady = true;
    requestAnimationFrame((t) => this.frame(t));
  }
}

const canvas = document.getElementById("stage");
window.__emberledger = new Emberledger(canvas);
