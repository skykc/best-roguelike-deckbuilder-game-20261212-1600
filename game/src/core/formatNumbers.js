// Number formatting for the HUD: thousands separators, signed deltas, and
// the big readable counters the contact sheet is judged by.
export function fmt(n) {
  return Math.round(n).toLocaleString("en-US");
}

export function signed(n) {
  return (n >= 0 ? "+" : "−") + fmt(Math.abs(n));
}

export function clamp(n, lo, hi) {
  return Math.max(lo, Math.min(hi, n));
}

export function pct(part, whole) {
  if (!whole) return 0;
  return Math.round((part / whole) * 100);
}
