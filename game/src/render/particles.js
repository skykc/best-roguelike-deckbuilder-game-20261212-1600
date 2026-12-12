// A light particle burst layer over the stage, DOM spans with CSS motion.
export function burstHtml(kind, seed = 1) {
  const glyphs = { hit: ["✦", "◆", "✧"], block: ["🛡", "✦"], heal: ["💚", "✦"], toll: ["◉", "🪙"] };
  const list = glyphs[kind] ?? glyphs.hit;
  return `<div class="particles">${Array.from({ length: 14 }, (_, i) => {
    const angle = ((i * 47 + seed * 31) % 360) * Math.PI / 180;
    const dist = 46 + ((i * 29 + seed) % 70);
    const dx = Math.round(Math.cos(angle) * dist), dy = Math.round(Math.sin(angle) * dist - 30);
    return `<span style="--dx:${dx}px;--dy:${dy}px;animation-delay:${i * 18}ms">${list[i % list.length]}</span>`;
  }).join("")}</div>`;
}
