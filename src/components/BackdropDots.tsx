"use client";

import { useEffect, useRef } from "react";

type Dot = { x: number; y: number; ox: number; oy: number };

export default function BackdropDots() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let w = 0, h = 0, dpr = 1;
    const dots: Dot[] = [];
    const mouse = { x: -9999, y: -9999 };
    const SPACING = 32;
    const RADIUS = 140;
    const PUSH = 40;

    const color = () =>
      getComputedStyle(document.documentElement).getPropertyValue("--foreground").trim() ||
      "#fff";

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      dots.length = 0;
      for (let y = SPACING; y < h; y += SPACING) {
        for (let x = SPACING; x < w; x += SPACING) {
          dots.push({ x, y, ox: x, oy: y });
        }
      }
    };

    const onMove = (e: MouseEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };
    const onLeave = () => { mouse.x = -9999; mouse.y = -9999; };

    let raf = 0;
    const tick = () => {
      ctx.clearRect(0, 0, w, h);
      const c = color();
      for (const d of dots) {
        const dx = d.ox - mouse.x;
        const dy = d.oy - mouse.y;
        const dist = Math.hypot(dx, dy);
        let tx = d.ox, ty = d.oy;
        if (dist < RADIUS) {
          const f = (1 - dist / RADIUS) * PUSH;
          tx += (dx / dist) * f;
          ty += (dy / dist) * f;
        }
        d.x += (tx - d.x) * 0.12;
        d.y += (ty - d.y) * 0.12;
        const boost = dist < RADIUS ? (1 - dist / RADIUS) * 0.6 : 0;
        ctx.globalAlpha = 0.35 + boost;
        ctx.fillStyle = c;
        ctx.beginPath();
        ctx.arc(d.x, d.y, 1.2, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
      raf = requestAnimationFrame(tick);
    };

    resize();
    tick();
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden
      className="pointer-events-none fixed inset-0 -z-10"
    />
  );
}
