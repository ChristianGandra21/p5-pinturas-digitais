const palettes = [
  { bg:'#FFFFFF', circle:'#AA3D1E', stick:'#261D25', ring:'#1E1D22', hole:'#C3C2C0', dot:'#1E1D22' },
  { bg:'#F5F0E8', circle:'#C8391A', stick:'#1A1218', ring:'#181520', hole:'#B0AEA8', dot:'#181520' },
  { bg:'#EEF0EC', circle:'#D4871A', stick:'#1A1A18', ring:'#1A1A18', hole:'#A8A89E', dot:'#1A1A18' },
  { bg:'#F0EEF5', circle:'#5C2D8C', stick:'#18101E', ring:'#18101E', hole:'#9E96B0', dot:'#18101E' },
  { bg:'#EAF2EC', circle:'#1A6B3A', stick:'#101A12', ring:'#101A12', hole:'#8EA898', dot:'#101A12' },
  { bg:'#1A1A1A', circle:'#E04E20', stick:'#F0EDE8', ring:'#D8D4CC', hole:'#1A1A1A', dot:'#D8D4CC' },
];
let idx = 0;

function setup() {
  createCanvas(400, 400);
  noLoop();
}

function draw() {
  const t = palettes[idx];
  background(t.bg);
  noStroke();

  fill(t.circle);
  circle(202, 158, 139 * 2);

  fill(t.stick);
  push(); rotate(radians(2.23237));
  rect(156.4, 126.832, 11, 123, 5.5); pop();

  push(); rotate(radians(6.91207));
  rect(192.793, 97, 12.7957, 208.6, 6.39785); pop();

  fill(t.ring);
  circle(171.5, 314.5, 80.5 * 2);

  fill(t.hole);
  circle(170.5, 314.5, 18.5 * 2);

  fill(t.dot);
  circle(169.5, 298.5, 5.5 * 2);
}

function mousePressed() {
  idx = (idx + 1) % palettes.length;
  redraw();
}