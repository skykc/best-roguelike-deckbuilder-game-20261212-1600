// Screen shake: small, decays fast, only when real damage lands.
export function shakeOffset(amount, time) {
  if (amount <= 0) return { x: 0, y: 0 };
  return {
    x: Math.sin(time * 91) * amount,
    y: Math.cos(time * 113) * amount * 0.7,
  };
}

export function decayShake(amount, dt) {
  return Math.max(0, amount - dt * 26);
}
