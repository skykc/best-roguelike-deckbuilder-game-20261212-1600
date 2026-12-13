// Keyboard input: 1–9 play cards, E ends the turn, T spends Toll,
// D opens the deck, M the map, H help, Esc closes overlays, Enter confirms.
export function attachKeyboard(game) {
  window.addEventListener("keydown", (event) => {
    const key = event.key.toLowerCase();
    if (key >= "1" && key <= "9") {
      game.dispatch("play-card-index", Number(key) - 1);
    } else if (key === "e" || key === " ") {
      event.preventDefault();
      game.dispatch("end-turn");
    } else if (key === "t") {
      game.dispatch("spend-toll");
    } else if (key === "d") {
      game.dispatch("toggle-deck");
    } else if (key === "m") {
      game.dispatch("toggle-map");
    } else if (key === "h") {
      game.dispatch("toggle-help");
    } else if (key === "escape") {
      game.dispatch("close-overlay");
    } else if (key === "enter") {
      game.dispatch("confirm");
    }
  });
}
