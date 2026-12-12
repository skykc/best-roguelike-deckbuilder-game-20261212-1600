// Tessa Quill: toll-keeper's coat, ledger under one arm, lantern in the other.
export function heroFigureSvg(size = 170) {
  return `<svg class="hero-svg" width="${size}" height="${size}" viewBox="0 0 150 150" aria-label="Tessa Quill">
  <path d="M52 140 L58 66 Q75 54 92 66 L98 140Z" fill="#3a2410"/>
  <path d="M58 66 L75 140 L92 66 L84 60 L75 96 L66 60Z" fill="#ffd166"/>
  <circle cx="75" cy="42" r="19" fill="#e8b48c"/>
  <path d="M54 40 Q56 16 75 15 Q96 16 97 42 L88 34 Q75 26 62 34Z" fill="#241408"/>
  <path d="M50 30 Q75 12 100 30 L104 22 Q75 2 46 22Z" fill="#7a2d08"/>
  <circle cx="68" cy="42" r="2.6" fill="#241408"/><circle cx="82" cy="42" r="2.6" fill="#241408"/>
  <path d="M68 52 Q75 56 82 52" stroke="#8a4a2a" stroke-width="2.5" fill="none"/>
  <rect x="30" y="78" width="26" height="34" rx="3" fill="#5c1f1f" transform="rotate(-9 43 95)"/>
  <rect x="34" y="82" width="18" height="26" fill="#f4e3c0" transform="rotate(-9 43 95)"/>
  <path d="M96 74 Q118 82 116 102" stroke="#3a2410" stroke-width="11" fill="none" stroke-linecap="round"/>
  <rect x="106" y="100" width="20" height="26" rx="4" fill="#2b1a08"/>
  <circle cx="116" cy="113" r="7" fill="#ffb84d"/>
  <circle cx="116" cy="113" r="13" fill="#ffb84d" opacity=".28"/>
  <path d="M60 140 L58 148 M90 140 L92 148" stroke="#241408" stroke-width="8" stroke-linecap="round"/>
</svg>`;
}
