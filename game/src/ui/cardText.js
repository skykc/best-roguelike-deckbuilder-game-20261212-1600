// Card rules text generated from the numbers, so text and effect can never
// disagree. One short line per effect, sized to read on a small contact sheet.
export function cardTextLines(card, chainBonus = 0, strength = 0) {
  const lines = [];
  if (card.dmg) {
    const per = card.dmg + chainBonus + strength;
    const hits = card.hits || 1;
    lines.push(hits > 1 ? `Deal ${per}×${hits} damage` : `Deal ${per} damage`);
    if (card.all) lines.push("to ALL foes");
  }
  if (card.block) lines.push(`Gain ${card.block + chainBonus} Block`);
  if (card.burn) lines.push(`Apply ${card.burn} Burn`);
  if (card.poison) lines.push(`Apply ${card.poison} Poison`);
  if (card.weak) lines.push(`Apply ${card.weak} Weak`);
  if (card.vuln) lines.push(`Apply ${card.vuln} Vulnerable`);
  if (card.draw) lines.push(`Draw ${card.draw}`);
  if (card.energy) lines.push(`Gain ${card.energy} Energy`);
  if (card.heal) lines.push(`Heal ${card.heal} HP`);
  if (card.str) lines.push(card.type === "power" ? `+${card.str} Strength` : `Gain ${card.str} Strength`);
  if (card.energyPerTurn) lines.push(`+${card.energyPerTurn} Energy / turn`);
  if (card.drawPerTurn) lines.push(`Draw ${card.drawPerTurn} / turn`);
  if (card.blockPerTurn) lines.push(`${card.blockPerTurn} Block / turn`);
  if (card.healPerTurn) lines.push(`Heal ${card.healPerTurn} / turn`);
  if (card.poisonPerTurn) lines.push(`${card.poisonPerTurn} Poison / turn`);
  if (card.chainBonus) lines.push(`Chain bonus +${card.chainBonus}`);
  if (card.toll) lines.push(`TOLL: lose ${card.toll} HP`);
  if (card.exhaust) lines.push("Exhaust");
  if (card.type === "power") lines.push("POWER");
  return lines;
}

export function wrapText(ctx, text, maxWidth) {
  const words = text.split(" ");
  const lines = [];
  let line = "";
  for (const word of words) {
    const trial = line ? line + " " + word : word;
    if (ctx.measureText(trial).width > maxWidth && line) {
      lines.push(line);
      line = word;
    } else {
      line = trial;
    }
  }
  if (line) lines.push(line);
  return lines;
}
