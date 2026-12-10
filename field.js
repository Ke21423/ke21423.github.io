// An original decorative landscape. The curves do not represent measurements.
const pen = document.querySelector("canvas").getContext("2d");
pen.scale(2, 2);
function line(points, color, width) {
  pen.beginPath();
  for (const [x, y] of points) pen.lineTo(x, y);
  pen.strokeStyle = color;
  pen.lineWidth = width;
  pen.stroke();
}
for (let x = 30; x < 600; x += 30) {
  for (let y = 30; y < 450; y += 30) {
    pen.fillStyle = "#adb9cd";
    pen.fillRect(x, y, 1.6, 1.6);
  }
}
pen.fillStyle = "#ff602f";
pen.beginPath();
pen.arc(407, 137, 99, 0, Math.PI * 2);
pen.fill();
// Draw the farthest ridge first so that the nearer ridges hide its base.
function ridge(x, y, centre, depth, radius) {
  return Math.exp(-(((x - centre) / radius) ** 2 + ((y - depth) / 0.33) ** 2));
}
for (let row = 0; row <= 54; row++) {
  const y = row / 54;
  const points = [];
  for (let x = 0; x <= 500; x += 2) {
    const height = 202 * ridge(x, y, 195, 0.36, 90)
      + 118 * ridge(x, y, 370, 0.6, 87) + 58 * ridge(x, y, 80, 0.73, 67);
    points.push([x + 84 - y * 70, 243 + 168 * y - height
      + 8 * Math.sin(x / 31 + 5 * y) + 4 * Math.cos(x / 14 - 7 * y)]);
  }
  line(points, "#204cd0", 1.55);
  pen.lineTo(points.at(-1)[0], 430);
  pen.lineTo(points[0][0], 430);
  pen.fillStyle = "#f9f8f3";
  pen.fill();
}
for (const x of [16, 584]) {
  for (const y of [18, 439]) {
    line([[x - 6, y], [x + 6, y]], "#12233e", 1);
    line([[x, y - 6], [x, y + 6]], "#12233e", 1);
  }
}
