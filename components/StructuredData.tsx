/** Schema.org data for search engines (built in lib/schema.ts). */
export default function StructuredData({ graph }: { graph: object[] }) {
  return (
    <script
      type="application/ld+json"
      // JSON-LD is data, not executable script; content is built from static site config at build time
      dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@graph": graph }).replace(/</g, "\\u003c") }}
    />
  );
}
