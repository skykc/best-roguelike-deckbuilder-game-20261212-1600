// Small screen shake when a big hit lands; magnitude scales with damage.
export function shakeClass(damage) {
  if (damage >= 18) return "shake-big";
  if (damage >= 9) return "shake-small";
  return "";
}
export function hitStopMs(damage) { return damage >= 18 ? 90 : damage >= 9 ? 45 : 0; }
