"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ArrowLeft, ArrowRight, Play } from "lucide-react";
import { orderedProjects } from "@/lib/projects";
import { asset } from "@/lib/asset";
import { projectRoute, withBase } from "@/lib/routes";
import { prefersReducedMotion } from "@/lib/scroll";
import { tr, ui, type Locale } from "@/lib/i18n";
import type { Project, Text } from "@/lib/types";
import { usePlayer } from "./player/PlayerProvider";

type Item = { project: Project; src: string; alt?: Text; main: boolean };

/** Every cover, then the extra photos of each project */
const byFeatured = [...orderedProjects.filter((p) => p.featured), ...orderedProjects.filter((p) => !p.featured)];
const items: Item[] = [
  ...byFeatured.flatMap((p) => {
    const src = p.thumbnail ?? (p.mediaType === "image" ? p.media : "");
    return src ? [{ project: p, src, alt: p.alt, main: true }] : [];
  }),
  ...byFeatured.flatMap((p) => (p.gallery ?? []).map((src, i) => ({ project: p, src, alt: p.galleryAlt?.[i] ?? p.alt, main: false }))),
];
/** Featured first means "closest to the middle": 4 2 0 1 3 */
const reel = items.reduce<Item[]>((row, item, i) => (i % 2 ? [...row, item] : [item, ...row]), []);
const first = reel.indexOf(items[0]);

/** A wheel of covers. It is a normal sideways scroller underneath, so touch, trackpad and keyboard just work. */
export default function Work({ locale }: { locale: Locale }) {
  const t = ui[locale];
  const open = usePlayer();
  const row = useRef<HTMLUListElement>(null);
  const [active, setActive] = useState(first);
  const current = reel[active];

  const go = (i: number, smooth = true) => {
    const ul = row.current;
    const li = ul?.children[Math.min(reel.length - 1, Math.max(0, i))] as HTMLElement | undefined;
    if (!ul || !li) return;
    ul.scrollTo({ left: li.offsetLeft + li.offsetWidth / 2 - ul.clientWidth / 2, behavior: smooth && !prefersReducedMotion() ? "smooth" : "instant" });
  };

  useEffect(() => {
    const ul = row.current;
    if (!ul) return;
    const cards = Array.from(ul.children) as HTMLElement[];
    let raf = 0;
    const turn = () => {
      raf = 0;
      const mid = ul.scrollLeft + ul.clientWidth / 2;
      let best = 0;
      let min = Infinity;
      cards.forEach((li, i) => {
        const d = (li.offsetLeft + li.offsetWidth / 2 - mid) / li.offsetWidth;
        li.style.setProperty("--d", Math.max(-3, Math.min(3, d)).toFixed(3));
        li.style.setProperty("--a", Math.min(3, Math.abs(d)).toFixed(3));
        if (Math.abs(d) < min) {
          min = Math.abs(d);
          best = i;
        }
      });
      setActive(best);
    };
    const ask = () => {
      raf ||= requestAnimationFrame(turn);
    };
    go(first, false);
    turn();
    ul.addEventListener("scroll", ask, { passive: true });
    window.addEventListener("resize", ask);
    return () => {
      cancelAnimationFrame(raf);
      ul.removeEventListener("scroll", ask);
      window.removeEventListener("resize", ask);
    };
  }, []);

  // The centred piece plays its silent loop while it is on screen
  useEffect(() => {
    const li = row.current?.children[active];
    const v = li?.querySelector("video");
    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    if (!v || prefersReducedMotion() || saveData) return;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return v.pause();
      if (!v.src) v.src = v.dataset.src ?? "";
      v.play()
        .then(() => v.classList.add("is-on"))
        .catch(() => {});
    });
    io.observe(v);
    return () => {
      io.disconnect();
      v.pause();
      v.classList.remove("is-on");
    };
  }, [active]);

  const play = (e: React.MouseEvent, p: Project) => {
    if (!open || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    open(p.id);
  };

  return (
    <section id="work" className="work" aria-labelledby="work-title">
      <h2 id="work-title" data-r="">
        {t.workTitle}
      </h2>
      <ul className="reel" ref={row} data-r="">
        {reel.map((it, i) => (
          <li key={it.src}>
            <a
              className="reel-card"
              data-card={it.main ? it.project.id : undefined}
              href={withBase(projectRoute(it.project, locale))}
              aria-label={`${tr(it.project.title, locale)}${it.project.tag ? `, ${tr(it.project.tag, locale)}` : ""}`}
              onClick={(e) => {
                if (i === active) return play(e, it.project);
                if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.detail === 0) return;
                e.preventDefault();
                go(i);
              }}
              onFocus={(e) => e.currentTarget.matches(":focus-visible") && go(i)}
              draggable={false}
            >
              <span className="frame">
                <Image src={asset(it.src)} alt={it.alt ? tr(it.alt, locale) : ""} fill sizes="(max-width: 640px) 70vw, 340px" draggable={false} />
                {it.main && it.project.preview && <video data-src={asset(it.project.preview)} muted loop playsInline preload="none" tabIndex={-1} aria-hidden="true" />}
              </span>
            </a>
          </li>
        ))}
      </ul>
      <div className="reel-bar" data-r="">
        <button type="button" aria-label={t.prevPiece} disabled={active === 0} onClick={() => go(active - 1)}>
          <ArrowLeft aria-hidden="true" />
        </button>
        <p aria-live="polite">
          <b>{tr(current.project.title, locale)}</b>
          {current.project.tag && <span>{tr(current.project.tag, locale)}</span>}
        </p>
        <a className="btn btn--blue" href={withBase(projectRoute(current.project, locale))} onClick={(e) => play(e, current.project)}>
          {current.project.mediaType === "video" ? (
            <>
              <Play aria-hidden="true" fill="currentColor" /> {t.watch}
            </>
          ) : (
            t.viewPhoto
          )}
        </a>
        <button type="button" aria-label={t.nextPiece} disabled={active === reel.length - 1} onClick={() => go(active + 1)}>
          <ArrowRight aria-hidden="true" />
        </button>
      </div>
    </section>
  );
}
