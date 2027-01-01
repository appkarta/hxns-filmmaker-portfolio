"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

type Panel = { id: string; title: string; short: string; text: string; points: string[]; href: string; image: string; focus: string };

export default function ServicePanels({ panels, seeLabel }: { panels: Panel[]; seeLabel: string }) {
  const [open, setOpen] = useState(0);
  return (
    <ul className="panels" data-r="">
      {panels.map((p, i) => (
        <li key={p.id} className={i === open ? "is-open" : ""} onPointerEnter={(e) => e.pointerType === "mouse" && setOpen(i)}>
          <Image src={p.image} alt="" fill sizes="(max-width: 820px) 100vw, 60vw" style={{ objectPosition: p.focus }} />
          <h3>
            <button type="button" aria-expanded={i === open} aria-controls={`panel-${p.id}`} onClick={() => setOpen(i)} onFocus={() => setOpen(i)}>
              {p.short}
            </button>
          </h3>
          <div className="panel-body" id={`panel-${p.id}`}>
            <div>
              <p className="panel-title">{p.title}</p>
              <p>{p.text}</p>
              <ul>
                {p.points.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
              <a href={p.href} className="btn btn--white" aria-label={`${seeLabel}: ${p.title}`}>
                {seeLabel} <ArrowUpRight aria-hidden="true" />
              </a>
            </div>
          </div>
        </li>
      ))}
    </ul>
  );
}
