import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { ButtonLink, JsonLd, Picture } from "@/components/ui";
import { SITE_URL } from "@/lib/content";

export function Breadcrumbs({ items }: { items: { label: string; href?: string }[] }) {
  const ld = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.label,
      ...(it.href ? { item: `${SITE_URL}${it.href}` } : {}),
    })),
  };
  return (
    <nav aria-label="Breadcrumb" className="mb-6">
      <JsonLd data={ld} />
      <ol className="flex flex-wrap items-center gap-1 text-sm text-muted">
        {items.map((it, i) => (
          <li key={it.label} className="flex items-center gap-1">
            {i > 0 && <ChevronRight aria-hidden className="h-3.5 w-3.5" />}
            {it.href ? (
              <Link href={it.href} className="py-2 hover:text-action hover:underline">
                {it.label}
              </Link>
            ) : (
              <span aria-current="page" className="py-2 text-ink">
                {it.label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

/** Split page hero: text left, image right (reference: industry landing hero). */
export function PageHero({
  eyebrow,
  title,
  lead,
  image,
  imageAlt = "",
  children,
  crumbs,
}: {
  eyebrow?: string;
  title: string;
  lead?: string | null;
  image?: string | null;
  imageAlt?: string;
  children?: React.ReactNode;
  crumbs?: { label: string; href?: string }[];
}) {
  return (
    <section className="bg-blue-tint">
      <div
        className={`container-site grid items-center gap-8 py-12 md:py-16 lg:gap-12 ${image ? "md:grid-cols-[1.1fr_1fr] lg:grid-cols-[1.05fr_1fr]" : ""}`}
      >
        <div className="hero-in min-w-0">
          {crumbs && <Breadcrumbs items={crumbs} />}
          {eyebrow && <p className="eyebrow mb-3">{eyebrow}</p>}
          <h1 className="text-display">{title}</h1>
          {lead && <p className="text-lead mt-5 max-w-2xl">{lead}</p>}
          {children && <div className="mt-8 flex flex-wrap gap-3">{children}</div>}
        </div>
        {image && (
          <Picture
            src={image}
            alt={imageAlt}
            priority
            sizes="(min-width: 1024px) 45vw, (min-width: 768px) 46vw, 100vw"
            className="hero-img-in block"
            imgClassName="aspect-[16/10] w-full rounded-[var(--radius-card)] object-cover shadow-[var(--shadow-card)]"
          />
        )}
      </div>
    </section>
  );
}

export function StatBand({ stats, note }: { stats: { value: string; label: string }[]; note?: string }) {
  return (
    <div>
      <dl className={`grid gap-6 ${stats.length === 4 ? "grid-cols-2 lg:grid-cols-4" : "grid-cols-1 sm:grid-cols-3"}`}>
        {stats.map((s) => (
          <div key={s.label} className="flex flex-col-reverse gap-2 border-t-2 border-navy pt-4">
            <dt className="eyebrow !text-muted">{s.label}</dt>
            <dd
              data-countup
              className="font-display text-[clamp(2.5rem,2rem+2vw,3.5rem)] font-bold leading-none text-navy tabular-nums"
            >
              {s.value}
            </dd>
          </div>
        ))}
      </dl>
      {note && <p className="mt-4 text-sm text-muted">{note}</p>}
    </div>
  );
}

export function CtaBand({
  title,
  body,
  primary,
  secondary,
}: {
  title: string;
  body?: string;
  primary: { label: string; href: string };
  secondary?: { label: string; href: string };
}) {
  return (
    <section className="bg-ink text-white" aria-labelledby="cta-title">
      <div className="container-site section-y text-center">
        <h2 id="cta-title" className="text-h2 mx-auto max-w-3xl !text-white">
          {title}
        </h2>
        {body && <p className="text-lead mx-auto mt-4 max-w-2xl text-white/85">{body}</p>}
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <ButtonLink href={primary.href} variant="light" track="cta_primary">
            {primary.label}
          </ButtonLink>
          {secondary && (
            <ButtonLink href={secondary.href} variant="onDark">
              {secondary.label}
            </ButtonLink>
          )}
        </div>
      </div>
    </section>
  );
}
