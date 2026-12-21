"use client";

import { useEffect, useRef } from "react";

/**
 * Hero background: a faint grid of four-point spark shapes. Sparks near the pointer light up
 * and fade out behind it (same idea as the atlassian.com hero grid, with sparks instead of squares).
 * Static and cheap when idle; respects prefers-reduced-motion.
 */
export default function SparkField({ gap = 44, radius = 130 }: { gap?: number; radius?: number }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const host = canvas?.parentElement;
    if (!canvas || !host) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    // Hover effect needs a mouse: skip entirely on touch-only devices (keeps phones fast)
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

    let w = 0,
      h = 0,
      cols = 0,
      rows = 0,
      dpr = 1;
    let glow = new Float32Array(0);
    let raf = 0;
    let pointer: { x: number; y: number } | null = null;

    const spark = (x: number, y: number, r: number) => {
      ctx.beginPath();
      ctx.moveTo(x, y - r);
      ctx.quadraticCurveTo(x, y, x + r, y);
      ctx.quadraticCurveTo(x, y, x, y + r);
      ctx.quadraticCurveTo(x, y, x - r, y);
      ctx.quadraticCurveTo(x, y, x, y - r);
      ctx.fill();
    };

    // Faint base pattern, strongest at the top-left and fading out (like the reference grid)
    const baseAlpha = (x: number, y: number) => {
      const d = Math.hypot(x / w, y / h);
      return Math.max(0, 0.16 - d * 0.13);
    };

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      let active = false;
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const i = r * cols + c;
          const x = c * gap + gap / 2 + (r % 2 ? gap / 2 : 0);
          const y = r * gap + gap / 2;
          if (pointer) {
            const d = Math.hypot(x - pointer.x, y - pointer.y);
            if (d < radius) glow[i] = Math.max(glow[i], 1 - d / radius);
          }
          const g = glow[i];
          const a = baseAlpha(x, y);
          if (a > 0.005) {
            ctx.fillStyle = `rgba(19,84,136,${a})`;
            spark(x, y, 4);
          }
          if (g > 0.01) {
            active = true;
            ctx.fillStyle = `rgba(36,142,203,${0.15 + g * 0.6})`;
            spark(x, y, 4 + g * 7);
            glow[i] = g * 0.93; // fade-out trail
          }
        }
      }
      raf = active || pointer ? requestAnimationFrame(draw) : 0;
    };

    const resize = () => {
      const rect = host.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = rect.width;
      h = rect.height;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      cols = Math.ceil(w / gap) + 1;
      rows = Math.ceil(h / gap) + 1;
      glow = new Float32Array(cols * rows);
      if (!raf) draw();
    };

    const onMove = (e: PointerEvent) => {
      const rect = host.getBoundingClientRect();
      pointer = { x: e.clientX - rect.left, y: e.clientY - rect.top };
      if (!raf) raf = requestAnimationFrame(draw);
    };
    const onLeave = () => {
      pointer = null;
      if (!raf) raf = requestAnimationFrame(draw);
    };

    let ro: ResizeObserver | null = null;
    const start = () => {
      resize();
      ro = new ResizeObserver(resize);
      ro.observe(host);
      if (!reduce) {
        host.addEventListener("pointermove", onMove, { passive: true });
        host.addEventListener("pointerleave", onLeave);
      }
    };
    // Start after the page is idle so the effect never delays the first paint or input
    const ric = (window as unknown as { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number })
      .requestIdleCallback;
    const idle = ric ? ric(start, { timeout: 1500 }) : window.setTimeout(start, 600);
    return () => {
      const cic = (window as unknown as { cancelIdleCallback?: (id: number) => void }).cancelIdleCallback;
      if (ric && cic) cic(idle);
      else clearTimeout(idle);
      ro?.disconnect();
      host.removeEventListener("pointermove", onMove);
      host.removeEventListener("pointerleave", onLeave);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [gap, radius]);

  return <canvas ref={canvasRef} aria-hidden className="pointer-events-none absolute inset-0 z-0 h-full w-full" />;
}
