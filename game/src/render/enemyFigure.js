// Enemy figures: one parametric silhouette per shape family, tinted by the
// foe's hue, with glowing eyes and a hurt flash. Bosses draw at double size.
const SHAPE_BODY = {
  imp: "small", rat: "small", moth: "winged", wasp: "winged", swarm: "winged",
  hound: "beast", eel: "serpent", serpent: "serpent", leech: "serpent", spider: "beast", crab: "beast",
  wraith: "ghost", revenant: "ghost", twin: "ghost",
  brute: "hulking", golem: "hulking", leviathan: "hulking", bell: "hulking", tome: "hulking", cathedral: "hulking",
  knight: "armored", sentry: "armored", warden: "armored", collector: "armored",
  dragon: "dragon", seraph: "winged", pope: "robed", priest: "robed", witch: "robed",
  auditor: "robed", piper: "robed", mother: "robed", queen: "robed", sovereign: "robed",
  god: "robed", firstkeeper: "robed",
};

export function drawEnemy(ctx, enemy, x, y, scale = 1, time = 0) {
  const body = SHAPE_BODY[enemy.shape] || "robed";
  const bob = Math.sin(time * 1.7 + enemy.hue) * 5;
  const flash = enemy.flash > 0;
  ctx.save();
  ctx.translate(x, y + bob);
  ctx.scale(scale, scale);

  ctx.fillStyle = "rgba(0,0,0,0.45)";
  ctx.beginPath();
  ctx.ellipse(0, 112, 66, 14, 0, 0, Math.PI * 2);
  ctx.fill();

  const main = flash ? "#ffffff" : `hsl(${enemy.hue}, 52%, 40%)`;
  const dark = flash ? "#ffd9d0" : `hsl(${enemy.hue}, 58%, 22%)`;
  const glow = `hsl(${enemy.hue}, 95%, 68%)`;

  if (body === "winged") drawWings(ctx, dark, glow, time);
  if (body === "dragon") drawWings(ctx, dark, glow, time, 1.5);

  ctx.fillStyle = main;
  ctx.strokeStyle = glow;
  ctx.lineWidth = 3;
  ctx.beginPath();
  if (body === "small") {
    ctx.ellipse(0, 30, 44, 58, 0, 0, Math.PI * 2);
  } else if (body === "beast") {
    ctx.ellipse(0, 52, 74, 44, 0, 0, Math.PI * 2);
  } else if (body === "serpent") {
    ctx.moveTo(-52, 110);
    ctx.quadraticCurveTo(-70, 20, -18, -6);
    ctx.quadraticCurveTo(30, -30, 22, -78);
    ctx.quadraticCurveTo(52, -96, 58, -70);
    ctx.quadraticCurveTo(40, -28, 34, 30);
    ctx.quadraticCurveTo(40, 84, 58, 110);
    ctx.closePath();
  } else if (body === "ghost") {
    ctx.moveTo(-48, 110);
    ctx.quadraticCurveTo(-56, -40, 0, -84);
    ctx.quadraticCurveTo(56, -40, 48, 110);
    for (let i = 0; i < 4; i++) {
      ctx.quadraticCurveTo(36 - i * 24, 88, 24 - i * 24, 110);
    }
    ctx.closePath();
  } else if (body === "hulking") {
    ctx.moveTo(-72, 112);
    ctx.quadraticCurveTo(-84, -30, -34, -78);
    ctx.lineTo(34, -78);
    ctx.quadraticCurveTo(84, -30, 72, 112);
    ctx.closePath();
  } else if (body === "armored") {
    ctx.moveTo(-46, 112);
    ctx.lineTo(-52, -20);
    ctx.quadraticCurveTo(-40, -84, 0, -88);
    ctx.quadraticCurveTo(40, -84, 52, -20);
    ctx.lineTo(46, 112);
    ctx.closePath();
  } else if (body === "dragon") {
    ctx.ellipse(0, 36, 66, 72, 0, 0, Math.PI * 2);
  } else {
    // robed
    ctx.moveTo(0, -96);
    ctx.quadraticCurveTo(60, -66, 54, 24);
    ctx.quadraticCurveTo(50, 84, 70, 112);
    ctx.lineTo(-70, 112);
    ctx.quadraticCurveTo(-50, 84, -54, 24);
    ctx.quadraticCurveTo(-60, -66, 0, -96);
    ctx.closePath();
  }
  ctx.fill();
  ctx.stroke();

  // Chest panel and trim so the silhouette reads as a dressed foe, not a blob.
  if (body === "robed" || body === "armored" || body === "hulking") {
    ctx.fillStyle = dark;
    ctx.beginPath();
    ctx.moveTo(0, -34);
    ctx.quadraticCurveTo(34, -6, 28, 66);
    ctx.quadraticCurveTo(16, 96, 0, 108);
    ctx.quadraticCurveTo(-16, 96, -28, 66);
    ctx.quadraticCurveTo(-34, -6, 0, -34);
    ctx.fill();
    ctx.strokeStyle = glow;
    ctx.lineWidth = 2.5;
    ctx.stroke();
    ctx.fillStyle = glow;
    ctx.font = "bold 26px Georgia, serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(enemy.boss ? "♛" : enemy.elite ? "☠" : "✚", 0, 30);
  }

  drawHead(ctx, body, dark, glow, enemy);
  drawArms(ctx, body, main, glow, time);
  ctx.restore();
}

function drawWings(ctx, dark, glow, time, size = 1) {
  const flap = Math.sin(time * 4) * 14;
  ctx.fillStyle = dark;
  ctx.strokeStyle = glow;
  ctx.lineWidth = 2.5;
  for (const side of [-1, 1]) {
    ctx.beginPath();
    ctx.moveTo(side * 30, -30);
    ctx.quadraticCurveTo(side * 130 * size, -110 - flap, side * 150 * size, -10 - flap);
    ctx.quadraticCurveTo(side * 96 * size, -34, side * 44, 30);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  }
}

function drawHead(ctx, body, dark, glow, enemy) {
  const hy = body === "beast" ? 6 : body === "small" ? -34 : -66;
  const hx = body === "beast" ? -58 : body === "serpent" ? 34 : 0;
  ctx.fillStyle = dark;
  ctx.beginPath();
  ctx.arc(hx, hy, body === "hulking" ? 30 : 26, 0, Math.PI * 2);
  ctx.fill();
  // Horns or crown for elites and bosses
  if (enemy.elite || enemy.boss) {
    ctx.strokeStyle = "#ffd94d";
    ctx.lineWidth = 5;
    for (const side of [-1, 1]) {
      ctx.beginPath();
      ctx.moveTo(hx + side * 18, hy - 20);
      ctx.quadraticCurveTo(hx + side * 40, hy - 52, hx + side * 26, hy - 68);
      ctx.stroke();
    }
  }
  // Glowing eyes
  ctx.fillStyle = glow;
  ctx.shadowColor = glow;
  ctx.shadowBlur = 12;
  for (const side of [-1, 1]) {
    ctx.beginPath();
    ctx.arc(hx + side * 10 - 4, hy - 2, 4.2, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.shadowBlur = 0;
  // Maw
  ctx.strokeStyle = glow;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(hx - 4, hy + 10, 10, 0.15 * Math.PI, 0.85 * Math.PI);
  ctx.stroke();
}

function drawArms(ctx, body, main, glow, time) {
  if (body === "beast" || body === "serpent" || body === "ghost") return;
  const sway = Math.sin(time * 2.3) * 6;
  ctx.strokeStyle = main;
  ctx.lineWidth = 15;
  ctx.lineCap = "round";
  for (const side of [-1, 1]) {
    ctx.beginPath();
    ctx.moveTo(side * 44, -16);
    ctx.quadraticCurveTo(side * 78, 26, side * 70, 66 + sway * side);
    ctx.stroke();
  }
  ctx.fillStyle = glow;
  for (const side of [-1, 1]) {
    ctx.beginPath();
    ctx.arc(side * 70, 70 + sway * side, 9, 0, Math.PI * 2);
    ctx.fill();
  }
}
