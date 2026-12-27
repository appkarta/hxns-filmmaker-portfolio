import { services } from "@/data/services";
import { tr, type Locale } from "@/lib/i18n";

/** Blue band with the services running across it. Decorative: the same names are real links in Services. */
export default function Strip({ locale }: { locale: Locale }) {
  const names = services.map((s) => tr(s.title, locale));
  return (
    <div className="strip" aria-hidden="true" data-strip="">
      <div>
        {[0, 1].map((k) => (
          <p key={k}>
            {names.map((n) => (
              <span key={n}>{n}</span>
            ))}
          </p>
        ))}
      </div>
    </div>
  );
}
