"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { ArrowUpRight, Pause, Play } from "lucide-react";
import { site } from "@/site.config";
import { asset } from "@/lib/asset";
import { prefersReducedMotion } from "@/lib/scroll";
import { tr, ui, type Locale } from "@/lib/i18n";
import Sparks from "./Sparks";

export default function Hero({ locale }: { locale: Locale }) {
  const t = ui[locale];
  const { hero } = site;
  // was = the photo being covered (null until the first change, so the first photo paints at once)
  const [{ cur, was }, setSlide] = useState<{ cur: number; was: number | null }>({ cur: 0, was: null });
  const [paused, setPaused] = useState(false);
  const [ready, setReady] = useState(false);
  const show = (i: number) => setSlide((s) => (s.cur === i ? s : { cur: i, was: s.cur }));

  // The other photos load once the page has finished with the important things
  useEffect(() => {
    const id = window.setTimeout(() => {
      setReady(true);
      if (prefersReducedMotion()) setPaused(true);
    }, 1800);
    return () => window.clearTimeout(id);
  }, []);

  useEffect(() => {
    if (paused || !ready) return;
    const id = window.setTimeout(() => {
      if (!document.hidden) setSlide((s) => ({ cur: (s.cur + 1) % hero.slides.length, was: s.cur }));
    }, hero.slideSeconds * 1000);
    return () => window.clearTimeout(id);
  }, [cur, paused, ready, hero.slideSeconds, hero.slides.length]);

  return (
    <section id="top" className="hero" aria-label={t.heroLabel}>
      <div className="hero-photos" aria-hidden="true">
        {hero.slides.map((s, i) =>
          i === 0 || ready ? (
            <div key={s.src} className={`${i === cur ? "is-on" : i === was ? "is-was" : ""} ${was === null ? "is-first" : ""}`}>
              <Image src={asset(s.src)} alt="" fill sizes="100vw" style={{ objectPosition: s.focus }} preload={i === 0} fetchPriority={i === 0 ? "high" : "low"} />
            </div>
          ) : null,
        )}
        {was !== null && <span key={`${was}-${cur}`} className="hero-wipe" />}
      </div>
      <Sparks />
      <div className="hero-body">
        <div>
          <p className="hero-line">
            {tr(hero.headline, locale).map((line) => (
              <span key={line}>
                <i>{line} </i>
              </span>
            ))}
          </p>
          <h1>{tr(hero.h1, locale)}</h1>
          <div className="ctas">
            <a href="#contact" className="btn btn--blue">
              {tr(hero.primaryCta, locale)} <ArrowUpRight aria-hidden="true" />
            </a>
            <a href="#work" className="btn">
              {tr(hero.secondaryCta, locale)}
            </a>
          </div>
        </div>
        <div className="hero-nav">
          <span>{tr(hero.slides[cur].label, locale)}</span>
          <div style={{ "--s": `${hero.slideSeconds}s` } as React.CSSProperties} className={paused || !ready ? "is-paused" : ""}>
            {hero.slides.map((s, i) => (
              <button key={s.src} type="button" aria-label={t.photo(i + 1, tr(s.label, locale))} aria-current={i === cur} onClick={() => { setReady(true); show(i); }} />
            ))}
            <button type="button" className="hero-pause" aria-label={paused ? t.playSlides : t.pauseSlides} onClick={() => setPaused((p) => !p)}>
              {paused ? <Play aria-hidden="true" /> : <Pause aria-hidden="true" />}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
