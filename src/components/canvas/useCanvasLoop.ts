import { useEffect, useRef } from "react";

export interface CanvasFrame {
  ctx: CanvasRenderingContext2D;
  width: number;
  height: number;
  /** Seconds since the loop started. */
  time: number;
}

interface Options {
  /** Max device-pixel ratio; lower on weak devices. */
  maxDpr: number;
  /** false → draw a single frame and stop (static render). */
  animate: boolean;
  draw: (frame: CanvasFrame) => void;
  /** Called on (re)size before drawing. */
  setup?: (width: number, height: number) => void;
}

/**
 * Sizes a canvas to its box, runs a requestAnimationFrame loop and pauses it
 * while the canvas is off-screen or the tab is hidden.
 */
export function useCanvasLoop({ maxDpr, animate, draw, setup }: Options) {
  const ref = useRef<HTMLCanvasElement>(null);
  const drawRef = useRef(draw);
  const setupRef = useRef(setup);
  useEffect(() => {
    drawRef.current = draw;
    setupRef.current = setup;
  });

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    let width = 0;
    let height = 0;
    let frame = 0;
    let visible = true;
    const start = performance.now();

    const render = () => {
      frame = 0;
      drawRef.current({ ctx, width, height, time: (performance.now() - start) / 1000 });
      if (animate && visible && !document.hidden) frame = requestAnimationFrame(render);
    };
    const kick = () => {
      if (!frame) frame = requestAnimationFrame(render);
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, maxDpr);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.max(1, Math.round(width * dpr));
      canvas.height = Math.max(1, Math.round(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      setupRef.current?.(width, height);
      kick();
    };

    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    const io = new IntersectionObserver(([entry]) => {
      visible = entry?.isIntersecting ?? true;
      if (visible) kick();
    });
    io.observe(canvas);
    const onVisibility = () => !document.hidden && kick();
    document.addEventListener("visibilitychange", onVisibility);
    resize();

    return () => {
      cancelAnimationFrame(frame);
      ro.disconnect();
      io.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [animate, maxDpr]);

  return ref;
}
