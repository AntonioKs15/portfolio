"use client";
import { useEffect, type RefObject } from "react";

export type Scene = {
  /** Chamado ao montar, redimensionar ou trocar de tema. w e h em pixels CSS. */
  resize(w: number, h: number, dpr: number): void;
  /** Desenha um quadro. Devolve true enquanto houver algo se movendo. */
  frame(dt: number, now: number): boolean;
  destroy?(): void;
};

export type Env = {
  canvas: HTMLCanvasElement;
  ctx: CanvasRenderingContext2D;
  box: HTMLElement;
  reduced: boolean;
  /** Retoma a animação depois de uma mudança de estado. */
  wake(): void;
  token(name: string): string;
};

export const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
export const smooth = (v: number) => {
  const t = clamp(v);
  return t * t * (3 - 2 * t);
};
/** Ruído fixo por célula, para o desenho ser igual em toda visita. */
export const noise = (x: number, y: number) => {
  const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453;
  return s - Math.floor(s);
};

/** Tamanho, tema, movimento reduzido e pausa fora da tela, comuns a todos os canvases. */
export function useCanvas(ref: RefObject<HTMLCanvasElement | null>, create: (env: Env) => Scene) {
  useEffect(() => {
    const canvas = ref.current;
    const box = canvas?.parentElement;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !box || !ctx) return;

    let raf = 0;
    let last = 0;
    let visible = false;
    const tick = (now: number) => {
      raf = 0;
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      if (scene.frame(dt, now / 1000)) raf = requestAnimationFrame(tick);
    };
    const wake = () => {
      if (raf || !visible || document.hidden) return;
      last = performance.now();
      raf = requestAnimationFrame(tick);
    };
    const pause = () => {
      cancelAnimationFrame(raf);
      raf = 0;
    };

    const scene = create({
      canvas, ctx, box, wake,
      reduced: matchMedia("(prefers-reduced-motion: reduce)").matches,
      token: (name) => getComputedStyle(box).getPropertyValue(name).trim(),
    });

    const layout = () => {
      const { clientWidth: w, clientHeight: h } = box;
      if (!w || !h) return;
      scene.resize(w, h, Math.min(2, devicePixelRatio || 1));
      wake();
    };
    const size = new ResizeObserver(layout);
    size.observe(box);
    const theme = new MutationObserver(layout);
    theme.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    const view = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible) wake();
      else pause();
    });
    view.observe(box);
    const onVisibility = () => (document.hidden ? pause() : wake());
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      pause();
      size.disconnect();
      theme.disconnect();
      view.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      scene.destroy?.();
    };
    // A cena é criada uma vez; o estado que muda chega por refs.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
}
