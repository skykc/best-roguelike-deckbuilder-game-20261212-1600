// Floating damage numbers anchored to whoever just got hit.
export function floatersFor(combat, target) {
  const list = (combat.floaters ?? []).filter((f) => f.target === target);
  if (!list.length) return "";
  return `<div class="floaters">${list.map((f, i) =>
    `<span class="floater floater-${f.cls}" style="animation-delay:${i * 90}ms;left:${38 + (i % 3) * 14}%">${f.text}</span>`).join("")}</div>`;
}
