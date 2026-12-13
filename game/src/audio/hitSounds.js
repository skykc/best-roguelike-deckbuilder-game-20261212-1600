// Impact sounds: hits land with a thud, blocks ring, death tolls once.
export function hitSound(engine) {
  engine.noise(0.1, 0.4, 500);
  engine.tone(110, 0.16, "sine", 0.5, 60);
}

export function blockSound(engine) {
  engine.tone(720, 0.14, "triangle", 0.3, 540);
}

export function deathSound(engine) {
  engine.tone(392, 0.5, "sine", 0.4);
  setTimeout(() => engine.tone(196, 0.8, "sine", 0.4), 220);
}

export function victorySound(engine) {
  [523, 659, 784, 1046].forEach((f, i) =>
    setTimeout(() => engine.tone(f, 0.35, "triangle", 0.35), i * 140));
}
