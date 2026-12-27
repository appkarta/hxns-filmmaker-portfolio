"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Play } from "lucide-react";
import type { Project } from "@/lib/types";
import { asset, ratio } from "@/lib/asset";
import { aspectOf } from "@/lib/projects";
import { projectRoute, withBase } from "@/lib/routes";
import { prefersReducedMotion } from "@/lib/scroll";
import { tr, ui, type Locale } from "@/lib/i18n";
import { usePlayer } from "./player/PlayerProvider";

/**
 * A project's cover. It links to the project's own page (what search engines follow);
 * where a player is available, a normal click opens the project over the page instead.
 */
export default function ProjectCard({ project, locale, hidden }: { project: Project; locale: Locale; hidden?: boolean }) {
  const open = usePlayer();
  const card = useRef<HTMLAnchorElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const [active, setActive] = useState(false);
  const title = tr(project.title, locale);
  const cover = project.thumbnail ?? (project.mediaType === "image" ? project.media : undefined);

  const start = () => {
    const v = video.current;
    if (!v || !project.preview || prefersReducedMotion()) return;
    if (!v.src) v.src = asset(project.preview);
    v.play()
      .then(() => setActive(true))
      .catch(() => {});
  };
  const stop = () => {
    video.current?.pause();
    setActive(false);
  };

  // Touch screens: light the card up (and play its loop) while it is in the middle of the screen
  useEffect(() => {
    const el = card.current;
    if (!el || window.matchMedia("(hover: hover)").matches) return;
    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    const io = new IntersectionObserver(
      ([e]) => {
        el.classList.toggle("is-near", e.isIntersecting);
        if (!e.isIntersecting) stop();
        else if (!saveData) start();
      },
      { rootMargin: "-35% 0px -35% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  // Desktop: the frame tilts towards the pointer and a blue light follows it
  const tilt = (e: React.PointerEvent<HTMLAnchorElement>) => {
    if (e.pointerType !== "mouse" || prefersReducedMotion()) return;
    const el = e.currentTarget;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width;
    const y = (e.clientY - r.top) / r.height;
    el.style.setProperty("--x", `${x * 100}%`);
    el.style.setProperty("--y", `${y * 100}%`);
    el.style.setProperty("--rx", `${(0.5 - y) * 7}deg`);
    el.style.setProperty("--ry", `${(x - 0.5) * 9}deg`);
  };
  const rest = (el: HTMLElement) => {
    el.style.setProperty("--rx", "0deg");
    el.style.setProperty("--ry", "0deg");
  };

  return (
    <li hidden={hidden} style={{ "--ar": ratio(aspectOf(project)) } as React.CSSProperties}>
      <a
        ref={card}
        data-card={project.id}
        className="card"
        href={withBase(projectRoute(project, locale))}
        onClick={(e) => {
          if (!open || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
          e.preventDefault();
          open(project.id);
        }}
        onPointerMove={tilt}
        onPointerEnter={(e) => e.pointerType === "mouse" && start()}
        onPointerLeave={(e) => {
          if (e.pointerType !== "mouse") return;
          stop();
          rest(e.currentTarget);
        }}
        onFocus={start}
        onBlur={stop}
      >
        <span className="frame" data-r="frame">
          {cover && <Image src={asset(cover)} alt={project.alt ? tr(project.alt, locale) : title} fill sizes="(max-width: 640px) 100vw, 50vw" />}
          {project.preview && <video ref={video} className={active ? "is-on" : ""} muted loop playsInline preload="none" tabIndex={-1} aria-hidden="true" />}
          {project.mediaType === "video" && (
            <span className="tag">
              <Play aria-hidden="true" fill="currentColor" /> {ui[locale].videoSuffix}
            </span>
          )}
        </span>
        <h3>{title}</h3>
        {project.tag && <p>{tr(project.tag, locale)}</p>}
      </a>
    </li>
  );
}
