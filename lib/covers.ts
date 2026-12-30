import type { Art } from "@/content/portfolio";

export const W = 800;
export const H = 500;
type Ctx = CanvasRenderingContext2D;
const RED = "#E0120F";

const rect = (c: Ctx, color: string | CanvasGradient, x: number, y: number, w: number, h: number) => {
  c.fillStyle = color;
  c.fillRect(x, y, w, h);
};
const poly = (c: Ctx, color: string | CanvasGradient, pts: number[]) => {
  c.fillStyle = color;
  c.beginPath();
  for (let i = 0; i < pts.length; i += 2) c.lineTo(pts[i], pts[i + 1]);
  c.fill();
};
const fade = (c: Ctx, y0: number, y1: number, a: string, b: string) => {
  const g = c.createLinearGradient(0, y0, 0, y1);
  g.addColorStop(0, a);
  g.addColorStop(1, b);
  return g;
};

function billboard(c: Ctx) {
  rect(c, fade(c, 0, H, "#101010", "#5c5a57"), 0, 0, W, H);
  // cidade ao fundo
  const tops = [340, 300, 360, 280, 330, 250, 345, 310, 270, 350, 320, 290, 355, 300];
  tops.forEach((y, i) => {
    rect(c, "#1c1c1c", i * 60, y, 54, H - y);
    for (let a = y + 14; a < 440; a += 22) if ((i * 7 + a) % 5 < 2) rect(c, "#8d8a85", i * 60 + 10 + ((a * 3) % 26), a, 7, 9);
  });
  rect(c, "#050505", 0, 440, W, 60);
  // outdoor
  poly(c, "rgba(255,255,255,.08)", [150, 70, 690, 90, 800, 0, 60, 0]);
  rect(c, "#000", 250, 300, 22, 160);
  rect(c, "#000", 530, 300, 22, 160);
  rect(c, "#000", 128, 78, 544, 244);
  rect(c, "#EDEAE4", 142, 92, 516, 216);
  poly(c, RED, [142, 308, 142, 210, 300, 92, 470, 92, 230, 308]);
  poly(c, "#0B0B0B", [230, 308, 470, 92, 520, 92, 290, 308]);
  [70, 110, 88, 150].forEach((b, i) => rect(c, i === 3 ? RED : "#0B0B0B", 470 + i * 42, 290 - b, 28, b));
  for (let i = 0; i < 5; i++) { rect(c, "#000", 180 + i * 108, 322, 5, 22); rect(c, "#fff", 170 + i * 108, 340, 25, 7); }
}

function checklist(c: Ctx) {
  rect(c, "#CFCBC4", 0, 0, W, H);
  c.save();
  c.transform(1, -0.08, 0.12, 1, 0, 32);
  rect(c, "rgba(0,0,0,.28)", 116, 52, 560, 420);
  rect(c, "#F4F2EE", 96, 30, 560, 420);
  rect(c, "#0B0B0B", 96, 30, 560, 58);
  c.lineCap = "square";
  for (let r = 0; r < 5; r++) {
    const y = 122 + r * 64;
    rect(c, "#0B0B0B", 126, y + 8, 120 - ((r * 37) % 50), 12);
    for (let k = 0; k < 5; k++) {
      const x = 282 + k * 70;
      const bad = k === 3 && r > 0 && r < 4;
      rect(c, bad ? RED : k === 4 && r > 2 ? "#D8D4CD" : "#1A1A1A", x, y - 10, 48, 48);
      c.strokeStyle = "#F4F2EE";
      c.lineWidth = 7;
      c.beginPath();
      if (bad) { c.moveTo(x + 15, y + 5); c.lineTo(x + 33, y + 23); c.moveTo(x + 33, y + 5); c.lineTo(x + 15, y + 23); }
      else if (!(k === 4 && r > 2)) { c.moveTo(x + 13, y + 14); c.lineTo(x + 21, y + 22); c.lineTo(x + 35, y + 5); }
      c.stroke();
    }
  }
  c.restore();
}

function columns(c: Ctx) {
  rect(c, fade(c, 0, H, "#0a0a0a", "#2e2d2b"), 0, 0, W, H);
  c.fillStyle = RED;
  c.beginPath();
  c.arc(400, 235, 175, 0, 7);
  c.fill();
  poly(c, "#D9D5CE", [90, 150, 400, 34, 710, 150]);
  poly(c, "#8b8781", [150, 138, 400, 48, 650, 138]);
  rect(c, "#EDEAE4", 90, 150, 620, 30);
  rect(c, "#777", 104, 180, 592, 10);
  for (let i = 0; i < 6; i++) {
    const x = 122 + i * 102;
    const g = c.createLinearGradient(x, 0, x + 46, 0);
    g.addColorStop(0, "#F4F1EB"); g.addColorStop(0.45, "#BDB9B2"); g.addColorStop(1, "#2a2928");
    rect(c, g, x, 204, 46, 206);
    for (let k = 1; k < 5; k++) rect(c, "rgba(0,0,0,.22)", x + k * 9, 204, 2, 206);
    rect(c, "#EDEAE4", x - 8, 190, 62, 14);
    rect(c, "#A5A19A", x - 8, 410, 62, 12);
  }
  ["#D9D5CE", "#A5A19A", "#6d6a66"].forEach((s, i) => rect(c, s, 76 - i * 26, 422 + i * 26, 648 + i * 52, 26));
}

function cinema(c: Ctx) {
  rect(c, "#070707", 0, 0, W, H);
  poly(c, fade(c, 40, 460, "rgba(255,255,255,.42)", "rgba(255,255,255,0)"), [150, 150, 650, 150, 800, 480, 0, 480]);
  poly(c, "#F4F1EB", [140, 34, 660, 34, 630, 176, 170, 176]);
  c.fillStyle = "#0B0B0B";
  c.beginPath();
  c.moveTo(372, 72); c.lineTo(440, 106); c.lineTo(372, 140);
  c.fill();
  for (let r = 0; r < 4; r++) {
    const s = 44 + r * 17, n = 9, y = 232 + r * 62 + r * r * 3;
    for (let k = 0; k < n; k++) {
      const x = W / 2 + (k - (n - 1) / 2) * s * 1.22 - s / 2;
      const mine = r === 2 && k === 5;
      c.fillStyle = mine ? RED : ["#8d8a85", "#6b6965", "#4b4a47", "#302f2d"][r];
      c.beginPath();
      c.roundRect(x, y, s, s * 0.95, [s * 0.28, s * 0.28, 4, 4]);
      c.fill();
      rect(c, mine ? "#8d0a08" : "rgba(0,0,0,.42)", x, y + s * 0.62, s, s * 0.33);
    }
  }
}

export const covers: Record<Art, (c: Ctx) => void> = { billboard, checklist, columns, cinema };
