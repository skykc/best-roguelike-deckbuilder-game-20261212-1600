// Mouse input: translates canvas clicks and hover into game actions.
// Coordinates are scaled from CSS pixels to the 1280×800 logical stage.
export function attachMouse(canvas, game) {
  function toStage(event) {
    const rect = canvas.getBoundingClientRect();
    return {
      x: ((event.clientX - rect.left) / rect.width) * canvas.width,
      y: ((event.clientY - rect.top) / rect.height) * canvas.height,
    };
  }

  canvas.addEventListener("mousemove", (event) => {
    const p = toStage(event);
    game.hover.x = p.x;
    game.hover.y = p.y;
    const hit = game.hits.at(p.x, p.y);
    canvas.style.cursor = hit ? "pointer" : "default";
    game.hoverAction = hit ? hit.action : null;
    game.hoverData = hit ? hit.data : null;
  });

  canvas.addEventListener("click", (event) => {
    const p = toStage(event);
    const hit = game.hits.at(p.x, p.y);
    if (hit) game.dispatch(hit.action, hit.data);
  });
}
