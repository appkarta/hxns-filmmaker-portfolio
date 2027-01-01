import { ui, type Locale } from "@/lib/i18n";

export default function Process({ locale }: { locale: Locale }) {
  const t = ui[locale];
  return (
    <section className="light sec process" aria-labelledby="process-title">
      <h2 id="process-title" data-r="">
        {t.processTitle}
      </h2>
      <ol data-fill="">
        {t.process.map(([a, b]) => (
          <li key={a}>
            <h3>{a}</h3>
            <p>{b}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
