// Ambient drone per act: two detuned oscillators through a slow filter,
// quiet enough to forget, present enough to miss when it stops.
export class AmbientDrone {
  constructor(engine) {
    this.engine = engine;
    this.nodes = null;
    this.act = 0;
  }

  setAct(act) {
    if (!this.engine.ctx || act === this.act) return;
    this.act = act;
    this.stop();
    const base = [55, 49, 46.25, 65.4][act - 1] || 55;
    const ctx = this.engine.ctx;
    const gain = ctx.createGain();
    gain.gain.value = 0.05;
    const filter = ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.value = 320;
    const oscA = ctx.createOscillator();
    oscA.type = "sawtooth";
    oscA.frequency.value = base;
    const oscB = ctx.createOscillator();
    oscB.type = "sawtooth";
    oscB.frequency.value = base * 1.007;
    const lfo = ctx.createOscillator();
    lfo.frequency.value = 0.07;
    const lfoGain = ctx.createGain();
    lfoGain.gain.value = 140;
    lfo.connect(lfoGain).connect(filter.frequency);
    oscA.connect(filter);
    oscB.connect(filter);
    filter.connect(gain).connect(this.engine.master);
    oscA.start(); oscB.start(); lfo.start();
    this.nodes = { oscA, oscB, lfo, gain };
  }

  stop() {
    if (!this.nodes) return;
    for (const key of ["oscA", "oscB", "lfo"]) {
      try { this.nodes[key].stop(); } catch { /* already stopped */ }
    }
    this.nodes = null;
  }
}
