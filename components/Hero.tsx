"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { person, site } from "@/site.config";
import { asset } from "@/lib/asset";
import { prefersReducedMotion } from "@/lib/scroll";
import { tr, ui, type Locale } from "@/lib/i18n";

/** Portrait over the sky. Both layers move at different speeds with the pointer and the scroll. */
export default function Hero({ locale }: { locale: Locale }) {
  const { hero } = site;
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion() || !window.matchMedia("(hover: hover)").matches) return;
    let raf = 0;
    const to = { x: 0, y: 0 };
    const at = { x: 0, y: 0 };
    const tick = () => {
      at.x += (to.x - at.x) * 0.07;
      at.y += (to.y - at.y) * 0.07;
      el.style.setProperty("--mx", at.x.toFixed(4));
      el.style.setProperty("--my", at.y.toFixed(4));
      raf = Math.abs(to.x - at.x) + Math.abs(to.y - at.y) > 0.002 ? requestAnimationFrame(tick) : 0;
    };
    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      to.x = (e.clientX - r.left) / r.width - 0.5;
      to.y = (e.clientY - r.top) / r.height - 0.5;
      raf ||= requestAnimationFrame(tick);
    };
    el.addEventListener("pointermove", move);
    return () => {
      cancelAnimationFrame(raf);
      el.removeEventListener("pointermove", move);
    };
  }, []);

  return (
    <section ref={ref} id="top" className="hero" data-scene="" aria-label={ui[locale].heroLabel}>
      <div className="hero-sky">
        <Image src={asset(hero.sky)} alt="" fill sizes="100vw" preload fetchPriority="high" />
      </div>
      <div className="hero-man">
        <Image src={asset(hero.portrait.src)} alt={tr(hero.portrait.alt, locale)} width={1086} height={1448} sizes="(max-width: 640px) 120vw, 75vh" preload fetchPriority="high" />
      </div>
      <div className="hero-body">
        <h1>
          <span className="hero-name">
            <i>{person.name}</i>
          </span>{" "}
          <span className="hero-role">{tr(hero.h1, locale)}</span>
        </h1>
        <div className="ctas">
          <a href="#contact" className="btn btn--blue">
            {tr(hero.primaryCta, locale)} <ArrowUpRight aria-hidden="true" />
          </a>
          <a href="#work" className="btn">
            {tr(hero.secondaryCta, locale)}
          </a>
        </div>
      </div>
    </section>
  );
}
