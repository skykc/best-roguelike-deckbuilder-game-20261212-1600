// The big centre callout: chain names, toll payouts, boss enrages.
export function calloutHtml(combat) {
  if (!combat?.callout) return "";
  return `<div class="callout" key="${combat.callout}">${combat.callout}</div>`;
}
