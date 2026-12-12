// The room map: branching lanes, named nodes, the road taken and the road ahead.
import { NODE_INFO, reachableNext } from "../engine/mapGen.js";
import { actByNumber } from "../data/acts.js";

export function mapHtml(run, opts = {}) {
  const map = run.map;
  const act = actByNumber(run.act);
  const reachable = new Set(reachableNext(map, run.nodeId));
  const W = 760, rowH = 44, laneW = 150;
  const H = map.rows * rowH + 30;
  const pos = (n) => ({ x: 95 + n.lane * laneW, y: H - 34 - n.row * rowH });
  const edges = map.nodes.flatMap((n) => n.next.map((id) => {
    const t = map.nodes.find((m) => m.id === id);
    const a = pos(n), b = pos(t);
    const taken = n.visited && t.visited;
    const open = n.id === run.nodeId && reachable.has(id);
    return `<line x1="${a.x}" y1="${a.y}" x2="${b.x}" y2="${b.y}" class="map-edge ${taken ? "edge-taken" : ""} ${open ? "edge-open" : ""}"/>`;
  })).join("");
  const nodes = map.nodes.map((n) => {
    const p = pos(n);
    const info = NODE_INFO[n.type];
    const isHere = n.id === run.nodeId;
    const isOpen = reachable.has(n.id) && !opts.readOnly;
    return `<g class="map-node node-${n.type} ${n.visited ? "node-visited" : ""} ${isHere ? "node-here" : ""} ${isOpen ? "node-open" : ""}"
        ${isOpen ? `data-action="travel" data-id="${n.id}"` : ""}>
      <circle cx="${p.x}" cy="${p.y}" r="${n.type === "boss" ? 21 : 16}"/>
      <text x="${p.x}" y="${p.y + 6}" text-anchor="middle" class="map-node-icon">${info.icon}</text>
      <text x="${p.x + 24}" y="${p.y + 4}" class="map-node-label">${n.type === "boss" && n.lane !== 1 ? "" : info.label}</text>
      ${isHere ? `<text x="${n.lane === 0 ? p.x - 6 : p.x}" y="${p.y - 26}" text-anchor="${n.lane === 0 ? "start" : "middle"}" class="map-here-label">▼ TESSA IS HERE</text>` : ""}
    </g>`;
  }).join("");
  const legend = Object.entries(NODE_INFO).filter(([k]) => k !== "gate")
    .map(([, v]) => `<span>${v.icon} ${v.label}</span>`).join("");
  return `<section class="map-screen">
    <h2>ACT ${run.act} — ${act.name}</h2>
    <p class="screen-sub">${act.tag} · choose the next room — the boss ends the act, the Ninth Toll ends the run.</p>
    <div class="map-wrap"><svg class="map-svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${Math.min(H, 560)}">${edges}${nodes}</svg>
      <div class="map-side">
        <div class="map-legend">${legend}</div>
        <div class="map-facts">
          <div>Floor <b>${run.nodeId ? Number(run.nodeId.split("-")[0]) + 1 : 0}/${act.rows}</b></div>
          <div>Deck <b>${run.deck.length} cards</b> · Relics <b>${run.relics.length}</b></div>
          <div>Gold <b>🪙 ${run.gold}</b> · HP <b>❤ ${run.hp}/${run.maxHp}</b></div>
          <div>Boss of this act: <b>${run.bossName ?? "unknown — reach the top"}</b></div>
          <p>Elites 💀 pay relics. Rests 🔥 mend or forge. Shops 🛒 sell cards, relics, potions and removal. Every road ends at a boss 👑.</p>
        </div>
      </div>
    </div>
  </section>`;
}
export function miniMapHtml(run) {
  const map = run.map;
  const rows = [];
  for (let row = map.rows - 1; row >= 0; row--) {
    const cells = map.nodes.filter((n) => n.row === row).map((n) => {
      const here = n.id === run.nodeId;
      return `<span class="mini-node ${n.visited ? "mini-visited" : ""} ${here ? "mini-here" : ""}" title="${NODE_INFO[n.type].label}">${here ? "▼" : NODE_INFO[n.type].icon}</span>`;
    }).join("");
    rows.push(`<div class="mini-row">${cells}</div>`);
  }
  return `<div class="mini-map"><div class="mini-title">ACT ${run.act} MAP</div>${rows.join("")}</div>`;
}
