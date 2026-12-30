"use client";
import { useRef } from "react";
import { clamp, smooth, useCanvas } from "@/lib/useCanvas";

/** Malha de pontos com ondas lentas que incham perto do mouse.
 *  "band" cobre a faixa inteira; "tide" forma uma onda que entra pela direita. */
export function DotField({ shape }: { shape: "band" | "tide" }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useCanvas(ref, ({ canvas, ctx, box, reduced, wake, token }) => {
    const gap = shape === "band" ? 8 : 10;
    let w = 0, h = 0, color = "", accent = "", t = 4;
    const mouse = { x: -999, y: -999, on: 0, target: 0 };
    const area = box.closest("section") ?? box;
    const move = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      const r = box.getBoundingClientRect();
      mouse.x = e.clientX - r.left;
      mouse.y = e.clientY - r.top;
      mouse.target = 1;
      wake();
    };
    const leave = () => { mouse.target = 0; wake(); };
    area.addEventListener("pointermove", move);
    area.addEventListener("pointerleave", leave);

    return {
      resize(width, height, dpr) {
        w = width; h = height;
        canvas.width = Math.round(w * dpr);
        canvas.height = Math.round(h * dpr);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        color = token("--dot");
        accent = token("--red");
      },
      frame(dt) {
        if (!reduced) t += dt;
        mouse.on += (mouse.target - mouse.on) * Math.min(1, dt * 6);
        ctx.clearRect(0, 0, w, h);
        const reach = shape === "band" ? 70 : 130;
        for (let y = gap / 2, j = 0; y < h; y += gap, j++) for (let x = gap / 2, i = 0; x < w; x += gap, i++) {
          let v: number;
          if (shape === "band") {
            v = smooth((Math.sin(i * 0.11 + t * 0.4 + Math.sin(j * 0.3 + t * 0.3)) + Math.sin(i * 0.047 - t * 0.27 + j * 0.24) - 0.5) / 1.4);
          } else {
            const u = x / w, k = y / h;
            const edge = 0.62 - 0.42 * smooth(k * 1.15) + 0.07 * Math.sin(k * 7 - t * 0.5) + 0.035 * Math.sin(k * 17 + t * 0.7);
            const fold = 0.62 + 0.38 * Math.sin((u - k * 0.75) * 15 + Math.sin(k * 5 + t * 0.35) * 1.7);
            v = smooth((u - edge) * 6) * fold;
          }
          const near = mouse.on * Math.exp(-(((x - mouse.x) ** 2 + (y - mouse.y) ** 2) / reach ** 2) * 2.2);
          const s = gap * 0.92 * clamp(shape === "band" ? 0.12 + v * 0.6 + near * 0.6 : v + near * 0.45);
          if (s < 0.6) continue;
          ctx.fillStyle = near > 0.35 ? accent : color;
          ctx.fillRect(x - s / 2, y - s / 2, s, s);
        }
        return !reduced || Math.abs(mouse.target - mouse.on) > 0.01;
      },
      destroy() {
        area.removeEventListener("pointermove", move);
        area.removeEventListener("pointerleave", leave);
      },
    };
  });

  return <div className={`dots dots-${shape}`} aria-hidden="true"><canvas ref={ref} /></div>;
}
