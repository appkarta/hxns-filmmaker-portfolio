"use client";

import { useEffect, useRef } from "react";
import { prefersReducedMotion } from "@/lib/scroll";

/** Blue sparks that rise over the hero and drift away from the pointer or finger. Pauses off screen. */
export default function Sparks() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx || prefersReducedMotion()) return;
    const host = canvas.parentElement!;
    let w = 0;
    let h = 0;
    let raf = 0;
    let before = 0;
    let visible = false;
    const pointer = { x: -999, y: -999 };
    type Spark = { x: number; y: number; vx: number; vy: number; life: number; max: number; size: number; tone: number };
    let sparks: Spark[] = [];

    const born = (s: Partial<Spark> = {}): Spark => ({
      x: Math.random() * w,
      y: h + 10,
      vx: (Math.random() - 0.5) * 14,
      vy: -(40 + Math.random() * 110),
      life: 0,
      max: 3 + Math.random() * 5,
      size: 0.8 + Math.random() * 1.7,
      tone: Math.random(),
      ...s,
    });
    const resize = () => {
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      w = host.clientWidth;
      h = host.clientHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const n = Math.round(Math.min(90, w / 14 + 14));
      sparks = Array.from({ length: n }, () => born({ y: Math.random() * h, life: Math.random() * 3 }));
    };
    const frame = (now: number) => {
      const dt = Math.min(0.05, (now - before) / 1000);
      before = now;
      ctx.clearRect(0, 0, w, h);
      ctx.globalCompositeOperation = "lighter";
      ctx.lineCap = "round";
      for (let i = 0; i < sparks.length; i++) {
        const s = sparks[i];
        const dx = s.x - pointer.x;
        const dy = s.y - pointer.y;
        const d = Math.hypot(dx, dy);
        if (d < 130 && d > 0) {
          s.vx += (dx / d) * 420 * dt;
          s.vy += (dy / d) * 220 * dt;
        }
        s.vx += Math.sin(now / 900 + i) * 9 * dt;
        s.vx *= 1 - 0.6 * dt;
        s.x += s.vx * dt;
        s.y += s.vy * dt;
        s.life += dt;
        if (s.life > s.max || s.y < -20) {
          sparks[i] = born();
          continue;
        }
        const a = Math.sin((s.life / s.max) * Math.PI);
        ctx.strokeStyle = s.tone > 0.8 ? `rgb(225 234 255 / ${a})` : s.tone > 0.35 ? `rgb(95 135 255 / ${a})` : `rgb(45 85 255 / ${a})`;
        ctx.lineWidth = s.size;
        ctx.beginPath();
        ctx.moveTo(s.x, s.y);
        ctx.lineTo(s.x - s.vx * 0.07, s.y - s.vy * 0.07);
        ctx.stroke();
      }
      raf = requestAnimationFrame(frame);
    };
    const sync = () => {
      const run = visible && !document.hidden;
      if (run && !raf) {
        before = performance.now();
        raf = requestAnimationFrame(frame);
      } else if (!run && raf) {
        cancelAnimationFrame(raf);
        raf = 0;
      }
    };
    const move = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      pointer.x = e.clientX - r.left;
      pointer.y = e.clientY - r.top;
    };
    const leave = () => (pointer.x = pointer.y = -999);

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(host);
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      sync();
    });
    io.observe(canvas);
    document.addEventListener("visibilitychange", sync);
    host.addEventListener("pointermove", move);
    host.addEventListener("pointerleave", leave);
    host.addEventListener("pointercancel", leave);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      document.removeEventListener("visibilitychange", sync);
      host.removeEventListener("pointermove", move);
      host.removeEventListener("pointerleave", leave);
      host.removeEventListener("pointercancel", leave);
    };
  }, []);

  return <canvas ref={ref} className="sparks" aria-hidden="true" />;
}
