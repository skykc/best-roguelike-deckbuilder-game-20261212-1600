// Mouse: one delegated click handler for every data-action in the game.
export function bindMouse(root, handler) {
  root.addEventListener("click", (event) => {
    const el = event.target.closest("[data-action]");
    if (!el || el.disabled) return;
    handler(el.dataset.action, el.dataset, event);
  });
  root.addEventListener("contextmenu", (event) => {
    if (event.target.closest(".card")) event.preventDefault();
  });
}
