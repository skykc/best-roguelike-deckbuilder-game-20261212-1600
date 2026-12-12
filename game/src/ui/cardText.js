// Card rules text, generated from the same numbers the engine resolves.
const POWER_TEXT = {
  powerScorch: "Scorch you apply +2.",
  powerMight: "Gain 1 Might each turn.",
  powerRegen: "Heal 2 HP each turn.",
  powerSap: "All enemies gain 1 Sap each turn.",
  powerPlating: "Gain 1 Plating each turn.",
  powerRust: "All enemies gain 1 Rust each turn.",
  powerToll: "Breaking a chain pays +1 Toll.",
  powerDraw: "Draw +1 card each turn.",
  powerChain: "Chain bonus +2 per link.",
  powerChainDraw: "Draw +1 card each turn.",
  powerOath: "+1 Energy every turn.",
};
export function cardRulesText(card) {
  const def = card.def;
  const up = card.up ? 3 : 0;
  const lines = [];
  const num = (p) => {
    const tok = def.extras.find((e) => e.startsWith(p));
    return tok ? Number(tok.slice(p.length)) || 0 : 0;
  };
  if (def.dmg > 0) {
    const hits = num("hits");
    lines.push(`Deal <b>${def.dmg + up}</b> damage${hits > 1 ? ` <b>${hits}</b> times` : ""}${def.extras.includes("aoe") ? " to <b>ALL</b> enemies" : ""}.`);
  }
  if (num("chainHit")) lines.push(`+<b>${num("chainHit")}</b> damage per chain link.`);
  if (def.block > 0) lines.push(`Gain <b>${def.block + up}</b> Block.`);
  if (num("chainBlock")) lines.push(`+<b>${num("chainBlock")}</b> Block per chain link.`);
  for (const [kind, label] of [["scorch", "Scorch"], ["rust", "Rust"], ["sap", "Sap"]]) {
    if (num(kind)) lines.push(`Apply <b>${num(kind)}</b> ${label}${def.extras.includes("aoe") || def.dmg === 0 ? " to all" : ""}.`);
  }
  for (const [kind, label] of [["might", "Might"], ["plating", "Plating"], ["regen", "Regen"]]) {
    if (num(kind)) lines.push(`Gain <b>${num(kind)}</b> ${label}.`);
  }
  if (num("draw")) lines.push(`Draw <b>${num("draw")}</b>.`);
  if (def.extras.includes("chainDraw")) lines.push("Draw 1 per chain link (max 3).");
  if (num("energy")) lines.push(`Gain <b>${num("energy")}</b> Energy.`);
  if (num("toll")) lines.push(`Gain <b>${num("toll")}</b> Toll.`);
  if (num("heal")) lines.push(`Heal <b>${num("heal")}</b> HP.`);
  if (num("gold")) lines.push(`Gain <b>${num("gold")}</b> gold.`);
  if (def.extras.includes("breakBank")) lines.push("Bank the chain: gain <b>2 Toll</b> per link, chain resets.");
  for (const tok of def.extras) if (POWER_TEXT[tok]) lines.push(POWER_TEXT[tok]);
  if (def.extras.includes("retain")) lines.push("<i>Retain.</i>");
  if (def.extras.includes("exhaust")) lines.push("<i>Exhaust.</i>");
  if (def.suit === "Toll") lines.push("<i>Wild suit: chains with anything.</i>");
  return lines.join(" ");
}
export function rarityLabel(rarity) {
  return { starter: "Starter", common: "Common", uncommon: "Uncommon", rare: "Rare", boss: "Boss" }[rarity] ?? rarity;
}
