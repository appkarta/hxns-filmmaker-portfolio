"use client";

import { useEffect } from "react";
import { prefersReducedMotion } from "@/lib/scroll";

const clamp = (v: number) => Math.min(1, Math.max(0, v));

/**
 * All scroll-driven motion, switched on with data attributes:
 *   data-r=""        rises into place           data-r="frame"  opens like a shutter
 *   data-words       words light up             data-parallax   the image drifts inside its frame
 *   data-strip       the row runs with scroll   data-grow       the panel widens to the full screen
 *   data-scene       --p goes 0 → 1 as the section passes; CSS does the rest (data-open: .is-open from that point)
 *   data-fill        --p goes 0 → 1 as the block enters (the steps light up)
 *   data-near        gets .is-near in the middle of the screen (touch)
 * Without JavaScript, or with reduced motion, everything is simply visible.
 */
export default function Motion() {
  useEffect(() => {
    if (prefersReducedMotion()) return;
    const all = (s: string) => Array.from(document.querySelectorAll<HTMLElement>(s));
    const observers: IntersectionObserver[] = [];

    const reveal = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          e.target.classList.add("is-in");
          reveal.unobserve(e.target);
        }),
      { rootMargin: "0px 0px -8% 0px" },
    );
    observers.push(reveal);
    all("[data-r]").forEach((el) => {
      // Never hide something the visitor is already looking at
      if (el.getBoundingClientRect().top < window.innerHeight) return;
      el.classList.add("is-wait");
      reveal.observe(el);
    });

    if (!window.matchMedia("(hover: hover)").matches) {
      const near = new IntersectionObserver((es) => es.forEach((e) => e.target.classList.toggle("is-near", e.isIntersecting)), {
        rootMargin: "-46% 0px -46% 0px",
      });
      all("[data-near]").forEach((el) => near.observe(el));
      observers.push(near);
    }

    const words = all("[data-words]").map((el) => {
      const spans = (el.textContent ?? "")
        .trim()
        .split(/\s+/)
        .map((w) => Object.assign(document.createElement("span"), { textContent: w }));
      el.replaceChildren(...spans.flatMap((s) => [s, " "]));
      return { el, spans };
    });
    const parallax = all("[data-parallax]").map((el) => ({ el, img: el.querySelector<HTMLElement>("img") }));
    const strips = all("[data-strip]").map((el) => ({ el, row: el.firstElementChild as HTMLElement }));
    const grows = all("[data-grow]");
    const scenes = all("[data-scene]");
    const fills = all("[data-fill]");

    let raf = 0;
    const paint = () => {
      raf = 0;
      const vh = window.innerHeight;
      words.forEach(({ el, spans }) => {
        const r = el.getBoundingClientRect();
        if (r.top > vh || r.bottom < 0) return;
        const p = clamp((vh * 0.88 - r.top) / (vh * 0.4 + r.height * 0.4)) * spans.length * 1.1;
        spans.forEach((s, i) => (s.style.opacity = String(Math.min(1, Math.max(0.24, p - i)))));
      });
      parallax.forEach(({ el, img }) => {
        const r = el.getBoundingClientRect();
        if (img && r.top < vh && r.bottom > 0) img.style.transform = `translateY(${-12 * clamp((vh - r.top) / (vh + r.height))}%)`;
      });
      strips.forEach(({ el, row }) => {
        const r = el.getBoundingClientRect();
        if (r.top < vh && r.bottom > 0) row.style.transform = `translateX(${el.dataset.strip === "-1" ? (vh - r.top) * 0.42 - 700 : -(vh - r.top) * 0.42}px)`;
      });
      scenes.forEach((el) => {
        const r = el.getBoundingClientRect();
        if (r.top > vh || r.bottom < -vh) return;
        const p = clamp(-r.top / (r.height - vh > 1 ? r.height - vh : vh));
        el.style.setProperty("--p", p.toFixed(4));
        if (el.dataset.open) el.classList.toggle("is-open", p >= Number(el.dataset.open));
      });
      fills.forEach((el) => {
        const r = el.getBoundingClientRect();
        if (r.top < vh && r.bottom > 0) el.style.setProperty("--p", clamp((vh * 0.85 - r.top) / (vh * 0.3 + r.height * 0.6)).toFixed(3));
      });
      grows.forEach((el) => {
        const p = clamp((vh - el.getBoundingClientRect().top) / (vh * 0.75));
        const k = 1 - p;
        el.style.clipPath = p >= 1 ? "" : `inset(0 ${k * 9}% 0 ${k * 9}% round ${k * 48}px ${k * 48}px 0 0)`;
      });
    };
    const ask = () => {
      raf ||= requestAnimationFrame(paint);
    };
    paint();
    window.addEventListener("scroll", ask, { passive: true });
    window.addEventListener("resize", ask);
    return () => {
      cancelAnimationFrame(raf);
      observers.forEach((o) => o.disconnect());
      window.removeEventListener("scroll", ask);
      window.removeEventListener("resize", ask);
    };
  }, []);

  return null;
}
