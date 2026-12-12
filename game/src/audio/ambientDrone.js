// A low road-drone per act, started on first interaction.
import { audio, isMuted } from "./audioEngine.js";

let nodes = null;
const ACT_ROOT = [98, 110, 87.3, 73.4];
export function startDrone(act) {
  const ac = audio();
  if (!ac || isMuted()) return;
  stopDrone();
  const gain = ac.createGain();
  gain.gain.value = 0.022;
  const root = ACT_ROOT[(act - 1) % 4];
  const oscs = [root, root * 1.5, root * 2.02].map((f) => {
    const o = ac.createOscillator();
    o.type = "sine";
    o.frequency.value = f;
    o.connect(gain);
    o.start();
    return o;
  });
  gain.connect(ac.destination);
  nodes = { gain, oscs };
}
export function stopDrone() {
  if (!nodes) return;
  nodes.oscs.forEach((o) => { try { o.stop(); } catch { /* already stopped */ } });
  nodes.gain.disconnect();
  nodes = null;
}
