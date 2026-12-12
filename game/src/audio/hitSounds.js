// Impact sounds scaled by damage.
import { tone, noiseBurst } from "./audioEngine.js";

export function hitSound(damage) {
  noiseBurst(0.12, Math.min(0.12, 0.04 + damage * 0.004), 700);
  tone(160 - Math.min(70, damage * 2), 0.16, "sawtooth", 0.05, 70);
}
export function blockSound() { tone(520, 0.09, "square", 0.035, 380); }
export function hurtSound(damage) { tone(220, 0.18, "sawtooth", 0.06, 110); if (damage >= 15) noiseBurst(0.2, 0.08, 500); }
export function killSound() {
  tone(659, 0.12, "triangle", 0.07);
  setTimeout(() => tone(880, 0.14, "triangle", 0.07), 90);
  setTimeout(() => tone(1318, 0.22, "triangle", 0.06), 190);
}
export function bossEnrageSound() { tone(98, 0.5, "sawtooth", 0.09, 196); }
