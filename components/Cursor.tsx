"use client";
import { useEffect, useRef } from "react";

export function Cursor() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || !matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const root = document.documentElement;
    const ease = matchMedia("(prefers-reduced-motion: reduce)").matches ? 1 : 0.24;
    let x = 0, y = 0, cx = 0, cy = 0, raf = 0, on = false;
    const loop = () => {
      cx += (x - cx) * ease;
      cy += (y - cy) * ease;
      el.style.transform = `translate3d(${cx}px, ${cy}px, 0)`;
      raf = Math.hypot(x - cx, y - cy) > 0.1 ? requestAnimationFrame(loop) : 0;
    };
    const move = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      x = e.clientX;
      y = e.clientY;
      if (!on) {
        on = true;
        cx = x;
        cy = y;
        root.classList.add("has-cursor"); // só esconde a seta depois que a bolinha aparece
        el.dataset.on = "";
      }
      el.toggleAttribute("data-big", !!(e.target as Element | null)?.closest?.("a, button"));
      if (!raf) raf = requestAnimationFrame(loop);
    };
    const leave = () => { on = false; delete el.dataset.on; };
    const down = () => el.setAttribute("data-down", "");
    const up = () => el.removeAttribute("data-down");
    addEventListener("pointermove", move, { passive: true });
    root.addEventListener("pointerleave", leave);
    addEventListener("pointerdown", down);
    addEventListener("pointerup", up);
    return () => {
      cancelAnimationFrame(raf);
      root.classList.remove("has-cursor");
      removeEventListener("pointermove", move);
      root.removeEventListener("pointerleave", leave);
      removeEventListener("pointerdown", down);
      removeEventListener("pointerup", up);
    };
  }, []);
  return <div ref={ref} className="cursor" aria-hidden="true"><i /></div>;
}
