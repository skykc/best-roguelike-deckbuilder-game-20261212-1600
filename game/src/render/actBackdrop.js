// Painted backdrop per act: sky, gate silhouettes, drifting ash or bubbles.
import { actByNumber } from "../data/acts.js";

export function backdropStyle(act) {
  const a = actByNumber(act);
  return `background:linear-gradient(180deg, ${a.sky[0]} 0%, ${a.sky[1]} 55%, ${a.sky[2]} 100%)`;
}
export function backdropSvg(act) {
  const a = actByNumber(act);
  const gates = [90, 330, 570, 810, 1050].map((x, i) => `
    <g opacity="${0.16 + i * 0.05}">
      <rect x="${x}" y="${150 - i * 8}" width="16" height="330" fill="#000"/>
      <rect x="${x + 120}" y="${150 - i * 8}" width="16" height="330" fill="#000"/>
      <rect x="${x - 8}" y="${132 - i * 8}" width="152" height="18" fill="#000"/>
      <circle cx="${x + 68}" cy="${122 - i * 8}" r="13" fill="${a.accent}"/>
    </g>`).join("");
  const motes = Array.from({ length: 42 }, (_, i) => {
    const x = (i * 173) % 1280, y = (i * 97) % 430, r = 1.4 + (i % 4);
    return `<circle cx="${x}" cy="${y}" r="${r}" fill="${a.accent}" opacity="${0.14 + (i % 5) * 0.07}"/>`;
  }).join("");
  return `<svg class="backdrop" viewBox="0 0 1280 520" preserveAspectRatio="xMidYMid slice">${gates}${motes}
    <ellipse cx="640" cy="512" rx="760" ry="66" fill="#000" opacity=".45"/></svg>`;
}
