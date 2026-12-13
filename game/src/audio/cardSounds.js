// Card sounds per suit: ember crackles, ink drips, salt grinds, glass rings.
export function cardSound(engine, suit) {
  if (!engine.ctx) return;
  if (suit === "ember") { engine.noise(0.18, 0.35, 700); engine.tone(180, 0.2, "sawtooth", 0.18, 90); }
  else if (suit === "ink") { engine.tone(520, 0.16, "sine", 0.35, 210); }
  else if (suit === "salt") { engine.noise(0.14, 0.3, 2400); engine.tone(140, 0.14, "triangle", 0.3); }
  else if (suit === "glass") { engine.tone(1560, 0.3, "sine", 0.3, 2090); engine.tone(2340, 0.22, "sine", 0.15); }
  else { engine.tone(880, 0.25, "square", 0.16); engine.tone(660, 0.3, "square", 0.12); }
}

export function draftSound(engine) {
  engine.tone(660, 0.12, "triangle", 0.3);
  setTimeout(() => engine.tone(990, 0.18, "triangle", 0.3), 90);
}
