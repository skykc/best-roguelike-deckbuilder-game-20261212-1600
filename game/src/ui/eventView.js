// A roadside event: a story, two priced choices, no take-backs.
export function eventHtml(run, event, result) {
  const [name, story, labelA, , labelB] = event;
  if (result) {
    return `<section class="event-screen"><h2>❓ ${name}</h2>
      <p class="event-story">${story}</p>
      <div class="screen-message">${result}</div>
      <button class="skip-btn" data-action="leave-node">Back to the road → map</button></section>`;
  }
  return `<section class="event-screen"><h2>❓ ${name}</h2>
    <p class="event-story">${story}</p>
    <div class="event-choices">
      <button class="event-choice" data-action="event-choice" data-i="0"><b>1.</b> ${labelA}</button>
      <button class="event-choice" data-action="event-choice" data-i="1"><b>2.</b> ${labelB}</button>
    </div>
    <p class="screen-sub">You carry 🪙 ${run.gold} · ❤ ${run.hp}/${run.maxHp} · deck ${run.deck.length} cards · relics ${run.relics.length}</p>
  </section>`;
}
