import { Breadcrumbs } from "@/components/sections/blocks";

type Section = { heading: string | null; level: number; blocks: { type: string; text: string }[] };

export default function LegalPage({
  doc,
  crumb,
}: {
  doc: { title: string | null; updated: string | null; sections: Section[] };
  crumb: string;
}) {
  return (
    <article className="container-site max-w-3xl py-12 md:py-16">
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: crumb }]} />
      <h1 className="text-display">{doc.title}</h1>
      {doc.updated && <p className="mt-3 text-muted">Last updated: {doc.updated}</p>}
      <div className="prose-legal mt-8">
        {doc.sections.map((s, i) => {
          const H = s.level >= 4 ? "h3" : "h2";
          // Keep blocks in their written order; group consecutive list items into one <ul>.
          const groups: { type: string; texts: string[] }[] = [];
          for (const b of s.blocks) {
            const last = groups[groups.length - 1];
            if (b.type === "li" && last?.type === "li") last.texts.push(b.text);
            else groups.push({ type: b.type, texts: [b.text] });
          }
          return (
            <section key={i} aria-label={s.heading ?? undefined}>
              {s.heading && <H className={H === "h3" ? "!mt-6 text-lg font-semibold" : ""}>{s.heading}</H>}
              {groups.map((g, j) =>
                g.type === "li" ? (
                  <ul key={j}>
                    {g.texts.map((t, k) => (
                      <li key={k}>{t}</li>
                    ))}
                  </ul>
                ) : (
                  <p key={j}>{g.texts[0]}</p>
                ),
              )}
            </section>
          );
        })}
      </div>
    </article>
  );
}
