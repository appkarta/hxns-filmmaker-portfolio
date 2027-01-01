"use client";

import { useEffect, useRef } from "react";
import { prefersReducedMotion } from "@/lib/scroll";

/** Silent clip over its still. It downloads and plays only while it is on screen. */
export default function Loop({ src }: { src: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const v = ref.current;
    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    if (!v || prefersReducedMotion() || saveData) return;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return v.pause();
      if (!v.src) v.src = src;
      v.play()
        .then(() => v.classList.add("is-on"))
        .catch(() => {});
    });
    io.observe(v);
    return () => io.disconnect();
  }, [src]);
  return <video ref={ref} className="loop" muted loop playsInline preload="none" tabIndex={-1} aria-hidden="true" />;
}
