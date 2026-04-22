"use client";

import { useEffect, useRef } from "react";

type Star = { x: number; y: number; z: number; r: number; vx: number; vy: number };

export default function HeroBackdrop() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let w = 0, h = 0, dpr = 1;
    const stars: Star[] = [];
    const mouse = { x: 0, y: 0 };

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

      stars.length = 0;
      const count = Math.floor((w * h) / 6000);
      for (let i = 0; i < count; i++) {
        const z = Math.random();
        stars.push({
          x: Math.random() * w,
          y: Math.random() * h,
          z,
          r: 0.4 + z * 1.4,
          vx: (Math.random() - 0.5) * 0.04,
          vy: 0.05 + z * 0.2,
        });
      }
    };

    const onMove = (e: MouseEvent) => {
      mouse.x = (e.clientX / w - 0.5) * 2;
      mouse.y = (e.clientY / h - 0.5) * 2;
    };

    let raf = 0;
    const tick = () => {
      ctx.clearRect(0, 0, w, h);
      const c = color();
      for (const s of stars) {
        s.x += s.vx + mouse.x * s.z * 0.3;
        s.y += s.vy + mouse.y * s.z * 0.3;
        if (s.y > h) { s.y = 0; s.x = Math.random() * w; }
        if (s.y < 0) s.y = h;
        if (s.x > w) s.x = 0;
        if (s.x < 0) s.x = w;
        ctx.globalAlpha = 0.25 + s.z * 0.65;
        ctx.fillStyle = c;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
      raf = requestAnimationFrame(tick);
    };

    resize();
    tick();
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onMove);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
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
