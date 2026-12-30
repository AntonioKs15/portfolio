"use client";
import { useEffect, useRef } from "react";
import type { Art } from "@/content/portfolio";
import { covers, H, W } from "@/lib/covers";
import { noise, useCanvas } from "@/lib/useCanvas";

const COLS = 64;
const ROWS = 40;

/** Capa em pixels que se revela bloco a bloco quando `active`. */
export function ProjectCover({ art, active }: { art: Art; active: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const state = useRef({ active, wake: () => {} });

  useEffect(() => {
    state.current.active = active;
    state.current.wake();
  }, [active]);

  useCanvas(ref, ({ canvas, ctx, box, reduced, wake, token }) => {
    const full = document.createElement("canvas");
    const pixels = document.createElement("canvas");
    const small = document.createElement("canvas");
    small.width = COLS;
    small.height = ROWS;
    const shown = new Uint8Array(COLS * ROWS);
    let progress = reduced ? 1 : 0;
    let inView = false;
    state.current.wake = wake;

    // Sem mouse não há hover: a capa se revela quando chega ao meio da tela.
    const touch = matchMedia("(hover: none)").matches;
    const view = new IntersectionObserver(([e]) => { inView = e.isIntersecting; wake(); }, { threshold: 0.7 });
    if (touch) view.observe(box);

    const edge = (i: number, n: number, size: number) => Math.round((i * size) / n);
    const copy = (i: number, from: HTMLCanvasElement) => {
      const x = i % COLS, y = Math.floor(i / COLS);
      const x0 = edge(x, COLS, canvas.width), y0 = edge(y, ROWS, canvas.height);
      const w = edge(x + 1, COLS, canvas.width) - x0, h = edge(y + 1, ROWS, canvas.height) - y0;
      ctx.drawImage(from, x0, y0, w, h, x0, y0, w, h);
    };

    return {
      resize(w, h, dpr) {
        for (const c of [canvas, full, pixels]) { c.width = Math.round(w * dpr); c.height = Math.round(h * dpr); }
        const f = full.getContext("2d")!;
        f.setTransform(full.width / W, 0, 0, full.height / H, 0, 0);
        covers[art](f);

        const s = small.getContext("2d", { willReadFrequently: true })!;
        s.imageSmoothingQuality = "high";
        s.drawImage(full, 0, 0, COLS, ROWS);
        const px = s.getImageData(0, 0, COLS, ROWS).data;
        const p = pixels.getContext("2d")!;
        const dark = document.documentElement.dataset.theme === "dark";
        p.fillStyle = token("--panel");
        p.fillRect(0, 0, pixels.width, pixels.height);
        p.fillStyle = token("--ink");
        const cw = pixels.width / COLS, ch = pixels.height / ROWS;
        for (let i = 0; i < COLS * ROWS; i++) {
          const lum = (px[i * 4] * 0.3 + px[i * 4 + 1] * 0.59 + px[i * 4 + 2] * 0.11) / 255;
          const k = Math.sqrt(dark ? lum : 1 - lum) * 0.9;
          p.fillRect(((i % COLS) + 0.5 - k / 2) * cw, (Math.floor(i / COLS) + 0.5 - k / 2) * ch, cw * k, ch * k);
        }
        shown.fill(0);
        ctx.drawImage(pixels, 0, 0);
      },
      frame(dt) {
        const goal = reduced || state.current.active || (touch && inView) ? 1 : 0;
        const step = reduced ? 1 : dt / 0.6;
        progress += Math.max(-step, Math.min(step, goal - progress));
        for (let i = 0; i < shown.length; i++) {
          const x = i % COLS, y = Math.floor(i / COLS);
          const want = progress > noise(x, y) * 0.6 + (1 - y / ROWS) * 0.38 ? 1 : 0;
          if (shown[i] === want) continue;
          shown[i] = want;
          copy(i, want ? full : pixels);
        }
        return progress !== goal;
      },
      destroy() { view.disconnect(); },
    };
  });

  return <span className="cover" aria-hidden="true"><canvas ref={ref} /></span>;
}
