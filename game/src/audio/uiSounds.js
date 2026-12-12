// Interface sounds: clicks, coins, the toll bell itself.
import { tone } from "./audioEngine.js";

export function clickSound() { tone(740, 0.05, "triangle", 0.04); }
export function coinSound() { tone(1318, 0.07, "square", 0.03); setTimeout(() => tone(1760, 0.12, "square", 0.03), 60); }
export function tollBellSound() {
  tone(1046, 0.5, "sine", 0.09);
  tone(1568, 0.38, "sine", 0.045);
  tone(2093, 0.24, "sine", 0.02);
}
export function victorySound() {
  [523, 659, 784, 1046].forEach((f, i) => setTimeout(() => tone(f, 0.32, "triangle", 0.08), i * 150));
}
export function defeatSound() {
  [392, 330, 262, 196].forEach((f, i) => setTimeout(() => tone(f, 0.4, "triangle", 0.07), i * 190));
}
export function endTurnSound() { tone(440, 0.1, "triangle", 0.05, 330); }
