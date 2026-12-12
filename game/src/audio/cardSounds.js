// Card sounds: a paper snap per suit, rising with the chain.
import { tone, noiseBurst } from "./audioEngine.js";

const SUIT_FREQ = { Ember: 330, Salt: 392, Verdigris: 440, Violet: 523, Toll: 659 };
export function playCardSound(suit, chainCount) {
  noiseBurst(0.07, 0.05, 2400);
  tone((SUIT_FREQ[suit] ?? 440) * (1 + Math.min(chainCount, 8) * 0.06), 0.14, "triangle", 0.07);
}
export function drawSound() { noiseBurst(0.05, 0.03, 3200); }
export function shuffleSound() { noiseBurst(0.22, 0.05, 1800); }
export function chainBreakSound(tollPaid) {
  tone(880, 0.1, "square", 0.04);
  setTimeout(() => tone(1174, 0.16, "square", 0.045), 70);
  if (tollPaid >= 4) setTimeout(() => tone(1568, 0.2, "square", 0.04), 150);
}
