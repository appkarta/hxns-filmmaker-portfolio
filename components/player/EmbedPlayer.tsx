"use client";

import { useState } from "react";
import Image from "next/image";
import { Play } from "lucide-react";
import { ui, type Locale } from "@/lib/i18n";
import styles from "./Player.module.css";

type Props = { source: { type: "youtube" | "vimeo"; id: string; hash?: string }; title: string; locale: Locale; poster?: string };

/** YouTube (privacy-enhanced) or Vimeo embed. With a `poster`, nothing is requested from them until the visitor presses play. */
export default function EmbedPlayer({ source, title, locale, poster }: Props) {
  const [loaded, setLoaded] = useState(false);
  const [started, setStarted] = useState(!poster);
  const src =
    source.type === "youtube"
      ? `https://www.youtube-nocookie.com/embed/${encodeURIComponent(source.id)}?autoplay=1&rel=0&modestbranding=1&playsinline=1&hl=${locale}`
      : `https://player.vimeo.com/video/${encodeURIComponent(source.id)}?autoplay=1&dnt=1&title=0&byline=0&portrait=0${
          source.hash ? `&h=${encodeURIComponent(source.hash)}` : ""
        }`;

  if (!started && poster) {
    return (
      <button type="button" className="poster" aria-label={`${ui[locale].watch}: ${title}`} onClick={() => setStarted(true)}>
        <Image src={poster} alt="" fill sizes="(max-width: 900px) 100vw, 60vw" preload fetchPriority="high" />
        <span className="btn btn--blue">
          <Play aria-hidden="true" fill="currentColor" /> {ui[locale].watch}
        </span>
      </button>
    );
  }

  return (
    <div className={styles.player}>
      {!loaded && (
        <div className={styles.loading} role="status">
          <span className={styles.spinner} aria-hidden="true" />
          <span className="sr-only">{ui[locale].loadingVideo}</span>
        </div>
      )}
      <iframe
        className={styles.iframe}
        src={src}
        title={`${title} — ${source.type === "youtube" ? "YouTube" : "Vimeo"} ${ui[locale].videoSuffix}`}
        allow="autoplay; fullscreen; picture-in-picture; encrypted-media"
        allowFullScreen
        onLoad={() => setLoaded(true)}
      />
    </div>
  );
}
