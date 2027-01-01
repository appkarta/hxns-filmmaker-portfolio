import Image from "next/image";
import { site } from "@/site.config";
import { asset } from "@/lib/asset";
import Loop from "./Loop";
import { tr, type Locale } from "@/lib/i18n";

/** Two rows of stills and silent clips that slide in opposite directions while you scroll. */
export default function Moments({ locale }: { locale: Locale }) {
  const { moments } = site;
  const half = Math.ceil(moments.items.length / 2);
  const rows = [moments.items.slice(0, half), moments.items.slice(half)];

  return (
    <section className="light moments" aria-label={tr(moments.line, locale)}>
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
                  {m.clip && <Loop src={asset(m.clip)} />}
                </li>
              )),
            )}
          </ul>
        </div>
      ))}
    </section>
  );
}
