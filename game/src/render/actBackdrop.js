// Act backdrops: layered silhouettes per act — tollgate arches, market
// stalls, library stacks, cathedral windows — drawn fresh every frame.
import { actInfo } from "../data/acts.js";

export function drawBackdrop(ctx, act, w, h, time = 0) {
  const info = actInfo(act);
  const grad = ctx.createLinearGradient(0, 0, 0, h);
  grad.addColorStop(0, info.sky[0]);
  grad.addColorStop(1, info.sky[1]);
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, w, h);

  // Distant glow behind the foe side.
  const glow = ctx.createRadialGradient(w * 0.72, h * 0.34, 40, w * 0.72, h * 0.34, 460);
  glow.addColorStop(0, info.accent + "44");
  glow.addColorStop(1, "transparent");
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, w, h);

  ctx.fillStyle = "rgba(0,0,0,0.35)";
  if (act === 1) drawArches(ctx, w, h);
  else if (act === 2) drawStalls(ctx, w, h);
  else if (act === 3) drawStacks(ctx, w, h);
  else drawWindows(ctx, w, h, info.accent);

  // Floor line and drifting embers/motes.
  ctx.fillStyle = "rgba(0,0,0,0.55)";
  ctx.fillRect(0, h - 196, w, 196);
  ctx.strokeStyle = info.accent + "66";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(0, h - 196);
  ctx.lineTo(w, h - 196);
  ctx.stroke();
  drawMotes(ctx, w, h, time, info.accent);
}

function drawArches(ctx, w, h) {
  for (let i = 0; i < 5; i++) {
    const x = 60 + i * (w / 4.6);
    ctx.fillRect(x, 120, 26, h - 316);
    ctx.fillRect(x + 150, 120, 26, h - 316);
    ctx.beginPath();
    ctx.arc(x + 88, 150, 88, Math.PI, 0);
    ctx.lineWidth = 24;
    ctx.strokeStyle = "rgba(0,0,0,0.35)";
    ctx.stroke();
  }
}

function drawStalls(ctx, w, h) {
  for (let i = 0; i < 6; i++) {
    const x = 30 + i * (w / 5.6);
    ctx.beginPath();
    ctx.moveTo(x, 210);
    ctx.lineTo(x + 90, 150);
    ctx.lineTo(x + 180, 210);
    ctx.closePath();
    ctx.fill();
    ctx.fillRect(x + 14, 210, 152, h - 406);
  }
}

function drawStacks(ctx, w, h) {
  for (let i = 0; i < 7; i++) {
    const x = 24 + i * (w / 6.4);
    ctx.fillRect(x, 90, 130, h - 286);
    ctx.fillStyle = "rgba(183,139,255,0.14)";
    for (let s = 0; s < 6; s++) ctx.fillRect(x + 10, 120 + s * 62, 110, 8);
    ctx.fillStyle = "rgba(0,0,0,0.35)";
  }
}

function drawWindows(ctx, w, h, accent) {
  for (let i = 0; i < 5; i++) {
    const x = 90 + i * (w / 4.4);
    ctx.fillStyle = accent + "22";
    ctx.beginPath();
    ctx.moveTo(x, h - 220);
    ctx.lineTo(x, 220);
    ctx.quadraticCurveTo(x + 65, 90, x + 130, 220);
    ctx.lineTo(x + 130, h - 220);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = accent + "55";
    ctx.lineWidth = 3;
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(x + 65, 130);
    ctx.lineTo(x + 65, h - 220);
    ctx.stroke();
  }
}

function drawMotes(ctx, w, h, time, accent) {
  ctx.fillStyle = accent + "aa";
  for (let i = 0; i < 42; i++) {
    const seed = i * 137.5;
    const x = (seed * 7 + time * (6 + (i % 5) * 3)) % w;
    const y = h - ((seed * 3 + time * (10 + (i % 7) * 4)) % (h - 160));
    ctx.globalAlpha = 0.25 + ((i * 29) % 50) / 80;
    ctx.beginPath();
    ctx.arc(x, y, 1.6 + (i % 3), 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;
}
