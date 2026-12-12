// The hand: fanned cards, energy orb, end-turn button, incoming damage warning.
import { cardHtml } from "./cardView.js";
import { canPlay } from "../engine/playCard.js";
import { incomingDamage } from "../engine/enemyIntents.js";
import { SUITS } from "../data/hero.js";

export function handHtml(run, combat) {
  const cards = combat.hand.map((card, i) => {
    const playable = canPlay(combat, card);
    let preview = "";
    if (combat.chain.count >= 1 && (card.def.suit === combat.chain.suit || card.def.suit === "Toll")) {
      preview = `${SUITS[combat.chain.suit].chainName} ×${combat.chain.count + 1}`;
    } else if (combat.chain.count >= 2) {
      preview = `break → +${combat.chain.count} Toll`;
    }
    return cardHtml(card, {
      playable, keyHint: String(i + 1), chainPreview: preview,
      attrs: `data-action="play-card" data-i="${i}"`,
      cls: `hand-card ${playable ? "playable" : ""}`,
    });
  }).join("");
  const incoming = incomingDamage(combat, combat);
  const unblocked = Math.max(0, incoming - combat.block);
  return `<div class="hand-zone">
    <div class="energy-orb" title="Energy"><span class="energy-num">${combat.energy}</span><small>/ ${combat.energyMax} ⚡</small></div>
    <div class="hand">${cards || `<div class="hand-empty">Hand empty — end the turn (E).</div>`}</div>
    <div class="turn-box">
      <div class="incoming ${unblocked > 0 ? "incoming-danger" : ""}">INCOMING ⚔ ${incoming}${combat.block ? ` − 🛡 ${combat.block}` : ""}${unblocked > 0 ? ` = <b>${unblocked} to HP</b>` : " · fully blocked"}</div>
      <button class="end-turn" data-action="end-turn">END TURN <small>(E)</small></button>
      <div class="turn-num">TURN ${combat.turn}</div>
    </div>
  </div>`;
}
