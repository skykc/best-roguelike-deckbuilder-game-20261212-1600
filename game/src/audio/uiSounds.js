// UI sounds: clicks, travel steps, coin, and the toll bell itself.
export function uiClick(engine) {
  engine.tone(840, 0.06, "triangle", 0.22);
}

export function travelSound(engine) {
  engine.noise(0.2, 0.18, 900);
  engine.tone(330, 0.2, "sine", 0.2, 440);
}

export function coinSound(engine) {
  engine.tone(1320, 0.09, "square", 0.14);
  setTimeout(() => engine.tone(1760, 0.16, "square", 0.14), 70);
}

export function tollBell(engine) {
  engine.tone(587, 0.6, "sine", 0.4);
  engine.tone(880, 0.45, "sine", 0.18);
}
