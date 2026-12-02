import { Breadcrumbs } from "./blocks";

type Section = { heading: string | null; level: number; blocks: { type: string; text: string }[] };

export default function LegalPage({ doc, crumb }: { doc: { title: string | null; updated: string | null; sections: Section[] }; crumb: string }) {
  return (
    <article className="container-site max-w-3xl py-12 md:py-16">
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: crumb }]} />
      <h1 className="text-display">{doc.title}</h1>
      {doc.updated && <p className="mt-3 text-muted">Last updated: {doc.updated}</p>}
      <div className="prose-legal mt-8">
        {doc.sections.map((s, i) => {
          const H = s.level >= 4 ? "h3" : "h2";
          const items = s.blocks.filter((b) => b.type === "li");
          return (
            <section key={i} aria-label={s.heading ?? undefined}>
              {s.heading && <H className={H === "h3" ? "!mt-6 text-lg font-semibold" : ""}>{s.heading}</H>}
              {s.blocks.filter((b) => b.type === "p").map((b, j) => <p key={j}>{b.text}</p>)}
              {items.length > 0 && <ul>{items.map((b, j) => <li key={j}>{b.text}</li>)}</ul>}
            </section>
          );
        })}
      </div>
    </article>
  );
}
