// Tessa Quill, drawn in vector shapes: hooded keeper with the ledger under
// one arm and a quill that burns at the tip. Idle bob, hurt flash.
export function drawHero(ctx, x, y, scale = 1, time = 0, flash = 0) {
  const bob = Math.sin(time * 2.1) * 4;
  ctx.save();
  ctx.translate(x, y + bob);
  ctx.scale(scale, scale);

  // Shadow
  ctx.fillStyle = "rgba(0,0,0,0.45)";
  ctx.beginPath();
  ctx.ellipse(0, 118, 62, 14, 0, 0, Math.PI * 2);
  ctx.fill();

  // Cloak
  const cloak = ctx.createLinearGradient(0, -90, 0, 120);
  cloak.addColorStop(0, flash > 0 ? "#ff8a7a" : "#5a2c14");
  cloak.addColorStop(1, "#2a1408");
  ctx.fillStyle = cloak;
  ctx.beginPath();
  ctx.moveTo(0, -96);
  ctx.quadraticCurveTo(58, -70, 52, 20);
  ctx.quadraticCurveTo(48, 84, 66, 118);
  ctx.lineTo(-66, 118);
  ctx.quadraticCurveTo(-48, 84, -52, 20);
  ctx.quadraticCurveTo(-58, -70, 0, -96);
  ctx.fill();
  ctx.strokeStyle = "#ff7a2f";
  ctx.lineWidth = 3;
  ctx.stroke();

  // Hood and face
  ctx.fillStyle = "#3a1a0c";
  ctx.beginPath();
  ctx.arc(0, -72, 34, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#f0c8a0";
  ctx.beginPath();
  ctx.arc(4, -68, 22, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#241207";
  ctx.beginPath();
  ctx.arc(12, -72, 3.4, 0, Math.PI * 2);
  ctx.arc(24, -72, 3.4, 0, Math.PI * 2);
  ctx.fill();
  // Hair streak of ember
  ctx.strokeStyle = "#ff7a2f";
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(-6, -92);
  ctx.quadraticCurveTo(-20, -60, -14, -34);
  ctx.stroke();

  // The ledger under her left arm
  ctx.save();
  ctx.translate(-52, 28);
  ctx.rotate(-0.18);
  ctx.fillStyle = "#6e1420";
  ctx.fillRect(-26, -34, 52, 68);
  ctx.fillStyle = "#f2e6c9";
  ctx.fillRect(-20, -28, 40, 56);
  ctx.strokeStyle = "#8a6d3b";
  ctx.lineWidth = 2;
  for (let i = 0; i < 5; i++) {
    ctx.beginPath();
    ctx.moveTo(-14, -16 + i * 11);
    ctx.lineTo(14, -16 + i * 11);
    ctx.stroke();
  }
  ctx.fillStyle = "#ffd94d";
  ctx.font = "bold 20px Georgia, serif";
  ctx.textAlign = "center";
  ctx.fillText("✚", 0, 6);
  ctx.restore();

  // Burning quill in her right hand
  ctx.save();
  ctx.translate(56, 6);
  ctx.rotate(0.5 + Math.sin(time * 3) * 0.06);
  ctx.strokeStyle = "#f2e6c9";
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(0, 34);
  ctx.lineTo(10, -44);
  ctx.stroke();
  ctx.fillStyle = "#ffffff";
  ctx.beginPath();
  ctx.moveTo(10, -44);
  ctx.quadraticCurveTo(34, -30, 16, 2);
  ctx.quadraticCurveTo(12, -22, 10, -44);
  ctx.fill();
  const flame = ctx.createRadialGradient(12, -52, 2, 12, -52, 26);
  flame.addColorStop(0, "#fff3b0");
  flame.addColorStop(0.5, "#ff7a2f");
  flame.addColorStop(1, "transparent");
  ctx.fillStyle = flame;
  ctx.beginPath();
  ctx.arc(12, -52, 26, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // Belt with toll tokens
  ctx.fillStyle = "#241207";
  ctx.fillRect(-44, 44, 88, 12);
  ctx.fillStyle = "#ffd94d";
  for (let i = 0; i < 4; i++) {
    ctx.beginPath();
    ctx.arc(-27 + i * 18, 50, 6, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}
