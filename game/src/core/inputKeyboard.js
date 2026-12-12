// Keyboard map: 1–9 cards, E end turn, T toll, Q/W/R/F potions, D deck, M map.
export function keyAction(event) {
  const k = event.key.toLowerCase();
  if (/^[1-9]$/.test(k)) return { type: "number", index: Number(k) - 1 };
  const map = {
    e: "end-turn", t: "spend-toll", d: "toggle-deck", m: "toggle-map", n: "toggle-mute",
    q: "potion-0", w: "potion-1", r: "potion-2", f: "potion-3",
    s: "draft-skip", escape: "close-overlay", enter: "confirm",
  };
  return map[k] ? { type: map[k] } : null;
}
export function bindKeyboard(handler) {
  window.addEventListener("keydown", (event) => {
    if (event.metaKey || event.ctrlKey || event.altKey) return;
    const action = keyAction(event);
    if (action) { event.preventDefault(); handler(action); }
  });
}
