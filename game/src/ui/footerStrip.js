// The scale strip printed at the foot of every screen, screenshots included.
import { scaleStripText } from "../data/scaleStrip.js";

export function footerStripHtml(extra = "") {
  return `<div class="footer-strip"><span class="footer-title">EMBERLEDGER</span> ${scaleStripText()}${extra ? ` · ${extra}` : ""}</div>`;
}
