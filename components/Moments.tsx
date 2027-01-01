"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { site } from "@/site.config";
import { asset } from "@/lib/asset";
import { prefersReducedMotion } from "@/lib/scroll";
import { tr, type Locale } from "@/lib/i18n";

/** Two rows of stills and silent clips that slide in opposite directions while you scroll. */
export default function Moments({ locale }: { locale: Locale }) {
  const { moments } = site;
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    if (saveData) return;
    const io = new IntersectionObserver((es) =>
      es.forEach(({ target, isIntersecting }) => {
        const v = target as HTMLVideoElement;
        if (!isIntersecting) return v.pause();
        if (!v.src) v.src = v.dataset.src ?? "";
        v.play()
          .then(() => v.classList.add("is-on"))
          .catch(() => {});
      }),
    );
    ref.current?.querySelectorAll("video").forEach((v) => io.observe(v));
    return () => io.disconnect();
  }, []);

  const half = Math.ceil(moments.items.length / 2);
  const rows = [moments.items.slice(0, half), moments.items.slice(half)];

  return (
    <section ref={ref} className="light moments" aria-label={tr(moments.line, locale)}>
      <p className="big" data-words="">
        {tr(moments.line, locale)}
      </p>
      {rows.map((list, r) => (
        <div key={r} className="marquee" data-strip={r ? "-1" : "1"}>
          <ul>
            {/* repeated so the row also fills very wide screens; the copies are decoration */}
            {[0, 1, 2].flatMap((copy) =>
              list.map((m) => (
                <li key={`${copy}-${m.src}`} aria-hidden={copy > 0 || undefined}>
                  <Image src={asset(m.src)} alt={copy ? "" : tr(m.alt, locale)} fill sizes="(max-width: 640px) 44vw, 240px" style={{ objectPosition: m.focus }} />
                  {m.clip && <video data-src={asset(m.clip)} muted loop playsInline preload="none" tabIndex={-1} aria-hidden="true" />}
                </li>
              )),
            )}
          </ul>
        </div>
      ))}
    </section>
  );
}
