// Title screen: the rule in one sentence, the scale in one strip, then the road.
import { SCALE } from "../data/scaleStrip.js";
import { ASCENSIONS } from "../data/ascensions.js";
import { heroFigureSvg } from "../render/heroFigure.js";
import { enemyFigureSvg } from "../render/enemyFigure.js";

export function titleHtml(opts = {}) {
  const asc = opts.ascension ?? 0;
  return `<section class="title-screen">
    <div class="title-figures">
      <div>${heroFigureSvg(190)}<div class="title-caption">Tessa Quill, toll-keeper</div></div>
      <div class="title-vs">⚔</div>
      <div>${enemyFigureSvg({ arch: "idol", act: 4, name: "The Ninth Tollkeeper" }, 190)}
        <div class="title-caption">The Ninth Tollkeeper</div></div>
    </div>
    <h1>EMBERLEDGER</h1>
    <p class="title-rule">Chain one suit, break it, and the toll pays you back.</p>
    <p class="title-sub">A roguelike deckbuilder down the Cinder Causeway: ${SCALE.cards} cards in five suits,
      ${SCALE.enemies} enemies and ${SCALE.bosses} bosses with numbered intents, ${SCALE.relics} relics,
      ${SCALE.acts} acts of branching rooms, ${SCALE.events} events and ${SCALE.potions} potions.
      Every enemy shows its exact next move. Every chain you break pays Toll tokens.
      Spend 3 Toll for +1 Energy and a card. Reach the Ninth Toll and pay it in full.</p>
    <div class="title-controls">
      <span><b>1–9</b> play card</span><span><b>E</b> end turn</span><span><b>T</b> spend Toll</span>
      <span><b>Q/W/R</b> potions</span><span><b>D</b> deck</span><span><b>M</b> map</span><span><b>click</b> target &amp; travel</span>
    </div>
    <div class="ascension-row">
      <button data-action="asc-down">−</button>
      <span>${asc === 0 ? "Standard road" : ASCENSIONS[asc - 1]}</span>
      <button data-action="asc-up">+</button>
    </div>
    <button class="skip-btn big-btn" data-action="new-run">▶ Begin the run — Act 1: The Ashen Tollgate</button>
  </section>`;
}
