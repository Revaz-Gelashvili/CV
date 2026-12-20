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
  /** Return `false` to let the loop sleep until `wake` is called. */
  draw: (frame: CanvasFrame) => boolean | void;
  /** Called on (re)size before drawing. */
  setup?: (width: number, height: number) => void;
  /** Subscribe to events that should wake a sleeping loop; return a cleanup. */
  wakeOn?: (wake: () => void) => () => void;
  /**
   * Frame-rate cap. Default 60: 90/120 Hz phones would otherwise redraw the
   * canvas up to twice as often for no visible gain.
   */
  fps?: number;
}

/**
 * Sizes a canvas to its box, runs a requestAnimationFrame loop and pauses it
 * while the canvas is off-screen or the tab is hidden.
 */
export function useCanvasLoop({ maxDpr, animate, draw, setup, wakeOn, fps = 60 }: Options) {
  const ref = useRef<HTMLCanvasElement>(null);
  const drawRef = useRef(draw);
  const setupRef = useRef(setup);
  const wakeOnRef = useRef(wakeOn);
  useEffect(() => {
    drawRef.current = draw;
    setupRef.current = setup;
    wakeOnRef.current = wakeOn;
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

    const interval = 1000 / fps;
    let last = -Infinity;

    const render = (now = performance.now()) => {
      frame = 0;
      // Skip this vsync if it comes too soon (2 ms slack for timer jitter).
      if (animate && now - last < interval - 2) {
        if (visible && !document.hidden) frame = requestAnimationFrame(render);
        return;
      }
      last = now;
      const keepGoing = drawRef.current({
        ctx,
        width,
        height,
        time: (performance.now() - start) / 1000,
      });
      if (keepGoing !== false && animate && visible && !document.hidden) {
        frame = requestAnimationFrame(render);
      }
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
    const unsubscribe = animate ? wakeOnRef.current?.(kick) : undefined;
    resize();

    return () => {
      cancelAnimationFrame(frame);
      ro.disconnect();
      io.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      unsubscribe?.();
    };
  }, [animate, maxDpr, fps]);

  return ref;
}
