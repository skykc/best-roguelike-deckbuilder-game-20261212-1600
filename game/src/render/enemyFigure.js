// Procedural enemy figures: one silhouette per archetype, palette per act.
const PALETTES = [
  ["#ff9a3c", "#7a2d08", "#ffd9a8"],
  ["#7fe7dc", "#14555c", "#d8fff8"],
  ["#5fe8a8", "#145c38", "#d2ffe6"],
  ["#c99aff", "#47206e", "#ecd9ff"],
];
function eyes(x, y, gap, color) {
  return `<circle cx="${x - gap}" cy="${y}" r="4.5" fill="${color}"/><circle cx="${x + gap}" cy="${y}" r="4.5" fill="${color}"/>`;
}
const SHAPES = {
  hound: (a, d, l) => `<ellipse cx="70" cy="78" rx="46" ry="26" fill="${d}"/><path d="M104 62 L140 74 L106 88 Z" fill="${d}"/><path d="M30 66 Q4 44 14 26 Q34 40 40 60Z" fill="${a}"/><rect x="44" y="96" width="10" height="34" fill="${d}"/><rect x="88" y="96" width="10" height="34" fill="${d}"/><path d="M96 52 L108 30 L116 56Z" fill="${a}"/>${eyes(118, 70, 7, l)}`,
  imp: (a, d, l) => `<ellipse cx="75" cy="86" rx="34" ry="40" fill="${d}"/><circle cx="75" cy="40" r="26" fill="${d}"/><path d="M52 26 L38 2 L64 16Z M98 26 L112 2 L86 16Z" fill="${a}"/><path d="M44 84 Q14 96 20 122 M106 84 Q136 96 130 122" stroke="${a}" stroke-width="9" fill="none" stroke-linecap="round"/>${eyes(75, 40, 10, l)}<path d="M62 54 Q75 64 88 54" stroke="${l}" stroke-width="3" fill="none"/>`,
  rogue: (a, d, l) => `<path d="M75 8 L104 52 L96 132 L54 132 L46 52Z" fill="${d}"/><circle cx="75" cy="44" r="20" fill="#1a1226"/><path d="M46 52 Q75 30 104 52 L96 40 Q75 24 54 40Z" fill="${a}"/><path d="M100 84 L138 66 L104 100Z" fill="${l}"/>${eyes(75, 44, 8, a)}`,
  widow: (a, d, l) => `<ellipse cx="75" cy="92" rx="36" ry="34" fill="${d}"/><circle cx="75" cy="52" r="22" fill="${d}"/><path d="M44 84 L8 58 M44 100 L6 104 M48 114 L18 140 M106 84 L142 58 M106 100 L144 104 M102 114 L132 140" stroke="${a}" stroke-width="7" stroke-linecap="round"/>${eyes(75, 50, 9, l)}<circle cx="75" cy="92" r="10" fill="${a}"/>`,
  golem: (a, d, l) => `<rect x="38" y="44" width="74" height="76" rx="14" fill="${d}"/><rect x="52" y="12" width="46" height="40" rx="10" fill="${d}"/><rect x="8" y="52" width="26" height="62" rx="12" fill="${d}"/><rect x="116" y="52" width="26" height="62" rx="12" fill="${d}"/><path d="M50 70 L100 70 M60 96 L92 96" stroke="${a}" stroke-width="5"/>${eyes(75, 32, 12, a)}<circle cx="75" cy="84" r="11" fill="${a}"/>`,
  moth: (a, d, l) => `<ellipse cx="36" cy="62" rx="36" ry="20" fill="${a}" opacity=".75" transform="rotate(-24 36 62)"/><ellipse cx="114" cy="62" rx="36" ry="20" fill="${a}" opacity=".75" transform="rotate(24 114 62)"/><ellipse cx="75" cy="88" rx="18" ry="42" fill="${d}"/><circle cx="75" cy="42" r="16" fill="${d}"/><path d="M64 30 Q48 6 34 10 M86 30 Q102 6 116 10" stroke="${l}" stroke-width="4" fill="none"/>${eyes(75, 42, 7, l)}`,
  brute: (a, d, l) => `<path d="M38 132 L46 58 Q75 34 104 58 L112 132Z" fill="${d}"/><circle cx="75" cy="38" r="24" fill="${d}"/><path d="M30 66 Q6 92 18 124 M120 66 Q144 92 132 124" stroke="${d}" stroke-width="17" fill="none" stroke-linecap="round"/><rect x="52" y="74" width="46" height="12" fill="${a}"/>${eyes(75, 38, 10, l)}<path d="M60 54 L90 54" stroke="${l}" stroke-width="4"/>`,
  serpent: (a, d, l) => `<path d="M30 132 Q30 92 72 92 Q118 92 112 56 Q108 28 132 22" stroke="${d}" stroke-width="26" fill="none" stroke-linecap="round"/><path d="M118 8 L148 24 L120 40Z" fill="${d}"/><path d="M140 26 L158 20 M140 30 L156 34" stroke="${a}" stroke-width="4"/>${eyes(128, 22, 6, l)}<path d="M44 118 Q72 104 100 116" stroke="${a}" stroke-width="5" fill="none"/>`,
  ghost: (a, d, l) => `<path d="M40 132 L40 62 Q40 18 75 18 Q110 18 110 62 L110 132 L94 116 L78 132 L62 116 L48 132Z" fill="${d}" opacity=".92"/><path d="M40 62 Q75 44 110 62" stroke="${a}" stroke-width="5" fill="none"/>${eyes(75, 58, 13, l)}<ellipse cx="75" cy="84" rx="9" ry="14" fill="#0b0614"/>`,
  crab: (a, d, l) => `<ellipse cx="75" cy="92" rx="48" ry="30" fill="${d}"/><circle cx="24" cy="56" r="22" fill="${a}"/><circle cx="126" cy="56" r="22" fill="${a}"/><path d="M36 116 L16 140 M56 122 L44 144 M96 122 L108 144 M114 116 L134 140" stroke="${d}" stroke-width="8" stroke-linecap="round"/><path d="M62 66 L58 44 M88 66 L92 44" stroke="${d}" stroke-width="6"/>${eyes(75, 40, 17, l)}`,
  hag: (a, d, l) => `<path d="M44 140 L58 62 L92 62 L106 140Z" fill="${d}"/><circle cx="75" cy="44" r="22" fill="#c8a888"/><path d="M48 40 Q75 4 104 36 L118 30 Q92 0 52 22Z" fill="${a}"/><path d="M104 78 L136 132" stroke="${l}" stroke-width="6" stroke-linecap="round"/><circle cx="104" cy="74" r="8" fill="${a}"/>${eyes(75, 44, 8, "#241408")}`,
  knight: (a, d, l) => `<path d="M48 140 L54 64 L96 64 L102 140Z" fill="${d}"/><path d="M54 64 L58 22 Q75 8 92 22 L96 64Z" fill="${d}"/><rect x="62" y="36" width="26" height="7" fill="${a}"/><path d="M102 70 L140 34 L146 44 L112 88Z" fill="${l}"/><path d="M40 76 L18 92 L26 128 L46 116Z" fill="${a}"/>${eyes(75, 40, 8, l)}`,
  idol: (a, d, l) => `<rect x="42" y="26" width="66" height="104" rx="10" fill="${d}"/><path d="M42 52 L108 52 M42 104 L108 104" stroke="${a}" stroke-width="5"/><circle cx="75" cy="78" r="17" fill="none" stroke="${a}" stroke-width="6"/><circle cx="75" cy="78" r="6" fill="${l}"/>${eyes(75, 40, 14, a)}<path d="M58 118 L92 118" stroke="${l}" stroke-width="4"/>`,
};
export function enemyFigureSvg(enemy, size = 150) {
  const [a, d, l] = PALETTES[(enemy.act - 1) % 4];
  const shape = SHAPES[enemy.arch] ?? SHAPES.ghost;
  return `<svg class="enemy-svg" width="${size}" height="${size}" viewBox="0 0 150 150" aria-label="${enemy.name}">${shape(a, d, l)}</svg>`;
}
