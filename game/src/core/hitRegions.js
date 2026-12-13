// Canvas hit regions: views register clickable rectangles each frame with an
// action name; the mouse layer dispatches the topmost region under the cursor.
export class HitRegions {
  constructor() {
    this.regions = [];
  }

  clear() {
    this.regions.length = 0;
  }

  add(x, y, w, h, action, data = null) {
    this.regions.push({ x, y, w, h, action, data });
  }

  at(mx, my) {
    for (let i = this.regions.length - 1; i >= 0; i--) {
      const r = this.regions[i];
      if (mx >= r.x && mx <= r.x + r.w && my >= r.y && my <= r.y + r.h) return r;
    }
    return null;
  }
}
