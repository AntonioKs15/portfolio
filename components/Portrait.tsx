"use client";
import { useRef } from "react";
import data from "@/content/portrait.json";
import { clamp, noise, smooth, useCanvas } from "@/lib/useCanvas";

const CODE = `const antonio = { cidade: "Manaus", cargo: "Desenvolvedor de software" }; async function entregar(projeto: Projeto) { await testar(projeto); return implantar(projeto); } describe("assento", () => { it("nunca vende duas vezes", async () => { const vendas = await Promise.all([comprar(a1), comprar(a1)]); expect(vendas.filter(v => v.ok)).toHaveLength(1); }); }); export type Placa = { id: string; livre: boolean }; `;

const { cols: COLS, rows: ROWS, grid } = data;
const LEVEL = grid.map((row) => Array.from(row, (c) => parseInt(c, 36)));
const LINES = Math.ceil(ROWS / 2); // cada caractere ocupa 1 coluna x 2 linhas da grade
const TOTAL = COLS * LINES;
const level = (x: number, y: number) => LEVEL[y]?.[x] ?? 0;

const TYPE_TIME = 2.4;
const REST = 0.3; // divisão entre código e pixels sem o mouse
const REACH = 8; // raio, em colunas, em que o mouse afasta os pixels

export function Portrait({ label }: { label: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useCanvas(ref, ({ canvas, ctx, box, reduced, wake, token }) => {
    const layer = () => document.createElement("canvas");
    const code = layer(), pixels = layer(), paper = layer(), base = layer();
    const shown = new Uint8Array(TOTAL); // 0 vazio, 1 código, 2 pixel
    let cell = 0, dpr = 1, paperColor = "";
    let time = reduced ? 99 : 0;
    let start = 0;
    let split = reduced ? REST : 1.2;
    const mouse = { x: 0, y: 0, tx: 0, ty: 0, on: 0, target: 0, side: REST };

    const paint = () => {
      const w = cell * COLS, h = cell * LINES * 2;
      for (const c of [canvas, code, pixels, paper, base]) { c.width = w; c.height = h; }
      canvas.style.width = `${w / dpr}px`;
      canvas.style.height = `${h / dpr}px`;
      paperColor = token("--paper");
      const inkColor = token("--ink");
      const dark = document.documentElement.dataset.theme === "dark";
      const tone = (v: number) => (dark ? 1 - (v - 1) / 34 : (v - 1) / 34);

      const c = code.getContext("2d")!, p = pixels.getContext("2d")!, b = paper.getContext("2d")!;
      c.fillStyle = p.fillStyle = inkColor;
      b.fillStyle = paperColor;
      c.textBaseline = "middle";
      c.textAlign = "center";
      c.font = `700 ${cell * 1.85}px Consolas, Menlo, "DejaVu Sans Mono", monospace`;

      for (let y = 0; y < ROWS; y++) for (let x = 0; x < COLS; x++) {
        const v = level(x, y);
        if (!v) continue;
        b.fillRect(x * cell, y * cell, cell, cell);
        const s = Math.round(cell * Math.sqrt(tone(v)) * 0.94);
        if (s > 0) p.fillRect(x * cell + ((cell - s) >> 1), y * cell + ((cell - s) >> 1), s, s);
      }
      for (let l = 0; l < LINES; l++) for (let x = 0; x < COLS; x++) {
        const a = level(x, l * 2), d = level(x, l * 2 + 1);
        if (!a && !d) continue;
        const t = tone(a && d ? (a + d) / 2 : a || d);
        c.globalAlpha = clamp(0.06 + t * 1.15);
        c.fillText(CODE[(l * 61 + x) % CODE.length], (x + 0.5) * cell, (l + 0.5) * cell * 2, cell * 1.15);
      }
      shown.fill(0);
    };

    const source = (kind: number) => (kind === 1 ? code : pixels);

    const track = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      const r = canvas.getBoundingClientRect();
      mouse.tx = ((e.clientX - r.left) / r.width) * COLS;
      mouse.ty = ((e.clientY - r.top) / r.height) * LINES * 2;
      const near = mouse.tx > -REACH && mouse.tx < COLS + REACH && mouse.ty > -REACH && mouse.ty < ROWS + REACH;
      if (near && !mouse.target) { mouse.x = mouse.tx; mouse.y = mouse.ty; }
      mouse.target = near ? 1 : 0;
      mouse.side = clamp(mouse.tx / COLS, 0.08, 0.95);
      wake();
    };
    const leave = () => { mouse.target = 0; mouse.side = REST; wake(); };
    const area = (box.closest("[data-hero]") as HTMLElement) ?? box;
    area.addEventListener("pointermove", track);
    area.addEventListener("pointerleave", leave);

    return {
      resize(w, h, ratio) {
        dpr = ratio;
        // célula inteira para os pixels ficarem nítidos; +0.3 evita encolher demais em telas comuns
        cell = Math.max(2, Math.floor(Math.min((w * dpr) / COLS, (h * dpr) / (LINES * 2)) + 0.3));
        paint();
      },
      frame(dt, now) {
        // relógio real: em aparelho lento a entrada pula quadros em vez de demorar mais
        start ||= now;
        if (!reduced) time = now - start;
        const typed = time / TYPE_TIME;
        const goal = typed < 0.85 ? 1.2 : mouse.side;
        const ease = reduced ? 1 : 1 - Math.exp(-dt * (time < TYPE_TIME + 1.5 ? 2.6 : 5));
        split += (goal - split) * ease;
        mouse.on += (mouse.target - mouse.on) * (reduced ? 1 : 1 - Math.exp(-dt * 7));
        const follow = 1 - Math.exp(-dt * 14);
        mouse.x += (mouse.tx - mouse.x) * follow;
        mouse.y += (mouse.ty - mouse.y) * follow;

        const bctx = base.getContext("2d")!, U = cell * 2;
        for (let l = 0, i = 0; l < LINES; l++) for (let x = 0; x < COLS; x++, i++) {
          const n = noise(x, l);
          const want = typed < (l / LINES) * 0.8 + n * 0.14 + (x / COLS) * 0.06 ? 0
            : x / COLS < split + (n - 0.5) * 0.24 ? 1 : 2;
          if (shown[i] === want) continue;
          shown[i] = want;
          bctx.clearRect(x * cell, l * U, cell, U);
          if (want) bctx.drawImage(source(want), x * cell, l * U, cell, U, x * cell, l * U, cell, U);
        }

        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.globalAlpha = smooth(time / 0.6);
        ctx.drawImage(paper, 0, 0);
        ctx.globalAlpha = 1;
        ctx.drawImage(base, 0, 0);

        if (mouse.on > 0.01 && !reduced) {
          const moved: [number, number, number, number, number][] = [];
          ctx.fillStyle = paperColor;
          const l0 = Math.max(0, Math.floor((mouse.y - REACH) / 2)), l1 = Math.min(LINES - 1, Math.ceil((mouse.y + REACH) / 2));
          const x0 = Math.max(0, Math.floor(mouse.x - REACH)), x1 = Math.min(COLS - 1, Math.ceil(mouse.x + REACH));
          for (let l = l0; l <= l1; l++) for (let x = x0; x <= x1; x++) {
            const kind = shown[l * COLS + x];
            if (!kind) continue;
            const dx = x + 0.5 - mouse.x, dy = l * 2 + 1 - mouse.y;
            const d = Math.hypot(dx, dy) || 0.01;
            if (d > REACH) continue;
            for (let k = 0; k < 2; k++) if (level(x, l * 2 + k)) ctx.fillRect(x * cell, (l * 2 + k) * cell, cell, cell);
            const push = (1 - d / REACH) ** 2 * REACH * 0.8 * mouse.on;
            moved.push([kind, x * cell, l * U, (dx / d) * push * cell, (dy / d) * push * cell]);
          }
          for (const [kind, x, y, ox, oy] of moved) ctx.drawImage(source(kind), x, y, cell, U, x + ox, y + oy, cell, U);
        }

        const settled = typed > 1.1 && Math.abs(goal - split) < 0.002 && Math.abs(mouse.target - mouse.on) < 0.01
          && Math.hypot(mouse.tx - mouse.x, mouse.ty - mouse.y) < 0.05;
        return !settled;
      },
      destroy() {
        area.removeEventListener("pointermove", track);
        area.removeEventListener("pointerleave", leave);
      },
    };
  });

  return (
    <div className="portrait" role="img" aria-label={label}>
      <canvas ref={ref} aria-hidden="true" />
    </div>
  );
}
