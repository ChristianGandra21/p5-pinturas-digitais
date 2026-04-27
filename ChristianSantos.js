const palettes = [
  '#AA3D1E', // original
  '#C8391A', // vermelho vivo
  '#D4871A', // âmbar
  '#5C2D8C', // roxo
  '#1A6B3A', // verde
  '#1A4F8C', // azul
];
let idx = 0;

function setup() {
  createCanvas(400, 400);
  noLoop();
  drawComposition();
}

function drawComposition() {
  const ctx = drawingContext;

  // 1. rect fill="#1E1E1E"
  ctx.fillStyle = '#1E1E1E';
  ctx.fillRect(0, 0, 400, 400);

  // 2. rect 
  ctx.fillStyle = '#C3C2C0';
  ctx.fillRect(0, 0, 400, 400);

  // 3. circle cx=191 cy=159 r=132 — gradiente radial de sombra
  let g0 = ctx.createRadialGradient(79, 107, 0, 79, 107, 215.407);
  g0.addColorStop(0, '#726960');
  g0.addColorStop(1, '#D8C7B6');
  ctx.fillStyle = g0;
  ctx.beginPath();
  ctx.arc(191, 159, 132, 0, Math.PI * 2);
  ctx.fill();

  // 4. circle cx=157 cy=308 r=74 — gradiente radial de sombra do anel
  let g1 = ctx.createRadialGradient(120, 267, 0, 120, 267, 120.806);
  g1.addColorStop(0, '#726960');
  g1.addColorStop(1, '#D8C7B6');
  ctx.fillStyle = g1;
  ctx.beginPath();
  ctx.arc(157, 308, 74, 0, Math.PI * 2);
  ctx.fill();

  // 5. circle cx=202 cy=158 r=139 — cor da paleta
  ctx.fillStyle = palettes[idx];
  ctx.beginPath();
  ctx.arc(202, 158, 139, 0, Math.PI * 2);
  ctx.fill();

  // 6. bastão esquerdo — rotate(2.23237 156.4 126.832)
  ctx.save();
  ctx.translate(156.4, 126.832);
  ctx.rotate(2.23237 * Math.PI / 180);
  ctx.fillStyle = '#261D25';
  roundRect(ctx, 0, 0, 11, 123, 5.5);
  ctx.restore();

  // 7. circle cx=171.5 cy=314.5 r=80.5
  ctx.fillStyle = '#1E1D22';
  ctx.beginPath();
  ctx.arc(171.5, 314.5, 80.5, 0, Math.PI * 2);
  ctx.fill();

  // 8. circle cx=170.5 cy=314.5 r=18.5
  ctx.fillStyle = '#C3C2C0';
  ctx.beginPath();
  ctx.arc(170.5, 314.5, 18.5, 0, Math.PI * 2);
  ctx.fill();

  // 9. bastão direito — rotate(6.91207 192.793 97)
  ctx.save();
  ctx.translate(192.793, 97);
  ctx.rotate(6.91207 * Math.PI / 180);
  ctx.fillStyle = '#1F1E24';
  roundRect(ctx, 0, 0, 12.7957, 208.6, 6.39785);
  ctx.restore();

  // 10. circle cx=169.5 cy=298.5 r=5.5
  ctx.fillStyle = '#1E1D22';
  ctx.beginPath();
  ctx.arc(169.5, 298.5, 5.5, 0, Math.PI * 2);
  ctx.fill();
}

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
  ctx.fill();
}

function mousePressed() {
  if (mouseX >= 0 && mouseX <= width && mouseY >= 0 && mouseY <= height) {
    idx = (idx + 1) % palettes.length;
    drawComposition();
  }
}