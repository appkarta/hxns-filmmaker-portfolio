"use client";

import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { orderedProjects as projects } from "@/lib/projects";
import { prefersReducedMotion } from "@/lib/scroll";
import type { Locale } from "@/lib/i18n";
import PlayerModal from "./PlayerModal";

type Open = (slug: string) => void;

/** null on pages without a player: there, cards are normal links to the project's page. */
const Ctx = createContext<Open | null>(null);
export const usePlayer = () => useContext(Ctx);

const HASH = "#work/";

const frameOf = (id: string) => document.querySelector<HTMLElement>(`#work [data-card="${CSS.escape(id)}"] .frame`);

/** The cover grows into the player and shrinks back to its place (the player's screen is named "shot" in CSS). */
function morph(from: HTMLElement | null, to: HTMLElement | null, change: () => void) {
  if (!document.startViewTransition || prefersReducedMotion()) return change();
  if (from) from.style.viewTransitionName = "shot";
  document
    .startViewTransition(() => {
      if (from) from.style.viewTransitionName = "";
      flushSync(change);
      if (to && to.offsetParent) to.style.viewTransitionName = "shot";
    })
    .finished.finally(() => {
      if (to) to.style.viewTransitionName = "";
    });
}

/** Holds which project is open and keeps it in the URL (#work/<slug>) so it can be shared. */
export default function PlayerProvider({ children, locale }: { children: React.ReactNode; locale: Locale }) {
  const [index, setIndex] = useState<number | null>(null);
  const opener = useRef<HTMLElement | null>(null);
  const pushed = useRef(false);

  const indexFromHash = () => {
    const h = decodeURIComponent(window.location.hash);
    if (!h.startsWith(HASH)) return null;
    const i = projects.findIndex((p) => p.id === h.slice(HASH.length));
    return i >= 0 ? i : null;
  };

  // Deep link + back button support
  useEffect(() => {
    const sync = () => setIndex(indexFromHash());
    const first = requestAnimationFrame(sync); // open a shared #work/<slug> link
    window.addEventListener("popstate", sync);
    window.addEventListener("hashchange", sync);
    return () => {
      cancelAnimationFrame(first);
      window.removeEventListener("popstate", sync);
      window.removeEventListener("hashchange", sync);
    };
  }, []);

  const open = useCallback((slug: string) => {
    const i = projects.findIndex((p) => p.id === slug);
    if (i < 0) return;
    opener.current = document.activeElement as HTMLElement | null;
    history.pushState({ hxnsPlayer: true }, "", `${HASH}${slug}`);
    pushed.current = true;
    morph(frameOf(slug), null, () => setIndex(i));
  }, []);

  const go = useCallback((dir: 1 | -1) => {
    setIndex((cur) => {
      if (cur === null) return cur;
      const next = (cur + dir + projects.length) % projects.length;
      history.replaceState(history.state, "", `${HASH}${projects[next].id}`);
      return next;
    });
  }, []);

  const close = useCallback(() => {
    const id = decodeURIComponent(window.location.hash).slice(HASH.length);
    morph(null, frameOf(id), () => setIndex(null));
    if (pushed.current && history.state?.hxnsPlayer) {
      pushed.current = false;
      history.back(); // popstate clears the index
    } else {
      history.replaceState(null, "", window.location.pathname + window.location.search + "#work");
    }
    requestAnimationFrame(() => opener.current?.focus({ preventScroll: true }));
  }, []);

  return (
    <Ctx.Provider value={open}>
      {children}
      {index !== null && (
        <PlayerModal
          locale={locale}
          project={projects[index]}
          index={index}
          total={projects.length}
          prev={projects[(index - 1 + projects.length) % projects.length]}
          next={projects[(index + 1) % projects.length]}
          onPrev={() => go(-1)}
          onNext={() => go(1)}
          onClose={close}
        />
      )}
    </Ctx.Provider>
  );
}
