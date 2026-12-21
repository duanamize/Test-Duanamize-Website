import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AlertTriangle, Handshake, Lightbulb, Target, TrendingUp } from "lucide-react";
import { content, getService, SITE_URL } from "@/lib/content";
import { CtaBand, PageHero } from "@/components/sections/blocks";
import { CaseCard } from "@/components/sections/cards";
import { ArrowLink, ButtonLink, IconList, JsonLd, SectionHeader } from "@/components/ui";
import Tabs from "@/components/ui/Tabs";

function clip(t: string, n = 158) {
  return t.length <= n ? t : t.slice(0, t.lastIndexOf(" ", n - 1)).replace(/[,;:.]$/, "") + "...";
}

export function generateStaticParams() {
  return content.services.map((s) => ({ slug: s.slug }));
}
export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) return {};
  return {
    title: s.title,
    description: clip(s.lead),
    alternates: { canonical: `/services/${s.slug}/` },
    openGraph: {
      url: `/services/${s.slug}/`,
      title: `${s.title} | Duanamize Global Services`,
      images: [{ url: `${s.image.replace(".jpg", "")}-1200.webp`, width: 1200, height: 675 }],
    },
  };
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) notFound();
  // Featured home stories first, so the same three stories represent each line everywhere
  const featured = content.home.featuredCases;
  const rank = (slug: string) => (featured.includes(slug) ? featured.indexOf(slug) : featured.length);
  const related = content.caseStudies.items
    .filter((c) => c.serviceLine === s.slug)
    .sort((a, b) => rank(a.slug) - rank(b.slug))
    .slice(0, 3);

  const ld = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: s.title,
    description: s.overview.body,
    serviceType: s.navTitle,
    url: `${SITE_URL}/services/${s.slug}/`,
    provider: { "@type": "Organization", name: content.site.name, url: SITE_URL },
    areaServed: "Worldwide",
  };

  return (
    <>
      <JsonLd data={ld} />
      <PageHero
        title={s.title}
        lead={s.lead}
        image={s.image}
        imageAlt={s.imageAlt}
        crumbs={[{ label: "Home", href: "/" }, { label: "Services", href: "/services/" }, { label: s.navTitle }]}
      >
        <ButtonLink href="/contact/" track="cta_service">
          Book a discovery conversation
        </ButtonLink>
        <ButtonLink href="/case-studies/" variant="secondary">
          Success stories
        </ButtonLink>
      </PageHero>

      {/* Overview and value points */}
      <section aria-labelledby="ov-title" className="section-y">
        <div className="container-site grid gap-10 md:grid-cols-[1.2fr_1fr]">
          <div>
            <h2 id="ov-title" className="text-h2">
              {s.overview.title}
            </h2>
            <p className="text-lead mt-4">{s.overview.body}</p>
            <p className="mt-6 text-sm">
              <span className="font-semibold text-ink">Tools: </span>
              {s.tools.join(", ")}
            </p>
          </div>
          <div className="rounded-[var(--radius-card)] bg-green-tint p-6 md:p-8">
            <h3 className="eyebrow mb-4 !text-ink">What you can expect</h3>
            <IconList items={s.overview.benefits} icon={TrendingUp} tone="green" />
          </div>
        </div>
      </section>

      {/* Capability explorer */}
      <section aria-labelledby="cap-title" className="section-y bg-surface-alt">
        <div className="container-site">
          <SectionHeader id="cap-title" title="Capabilities" body={s.capabilitiesIntro} />
          <div className="mt-10">
            <Tabs
              label="Capabilities"
              items={s.capabilities.map((c, i) => ({
                id: `cap-${i}`,
                label: c.title,
                panel: (
                  <div className="card p-6 md:p-10">
                    <h3 className="text-h3">{c.title}</h3>
                    <p className="mt-3 max-w-3xl">{c.body}</p>
                  </div>
                ),
              }))}
            />
          </div>
        </div>
      </section>

      {/* Industry applications: coloured feature band */}
      <section aria-labelledby="ind-title" className="bg-navy text-white">
        <div className="container-site section-y">
          <SectionHeader id="ind-title" title="Industry applications" body={s.industriesIntro} onDark />
          <ul className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {s.industries.map((ind) => (
              <li
                key={ind.name}
                className="flex flex-col rounded-[var(--radius-card)] bg-white/[0.07] p-6 ring-1 ring-white/15"
              >
                <h3 className="text-h3 !text-white">{ind.name}</h3>
                <h4 className="eyebrow mb-3 mt-4 !text-green">Use cases</h4>
                <IconList items={ind.useCases} icon={Target} tone="onDark" className="flex-1 text-white/90" />
              </li>
            ))}
          </ul>
        </div>
      </section>

      {s.howWeBuild && (
        <section aria-labelledby="build-title" className="section-y">
          <div className="container-site">
            <SectionHeader id="build-title" title={s.howWeBuildTitle ?? "How we build"} />
            <ol className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
              {s.howWeBuild.map((p, i) => (
                <li key={p.title} className="border-t-2 border-navy pt-5">
                  <p className="eyebrow">
                    Step {i + 1} &middot; {p.duration}
                  </p>
                  <h3 className="mt-2 text-lg font-semibold">{p.title}</h3>
                  <p className="mt-2 text-sm">{p.body}</p>
                </li>
              ))}
            </ol>
            {s.deliveryNote && (
              <p className="mt-10 flex max-w-3xl gap-3 rounded-xl border-l-4 border-navy bg-blue-tint p-4">
                <Handshake aria-hidden className="mt-0.5 h-5 w-5 flex-none text-navy" />
                <span>{s.deliveryNote}</span>
              </p>
            )}
          </div>
        </section>
      )}

      {/* Best practices and pitfalls */}
      <section aria-labelledby="bp-title" className="section-y">
        <div className="container-site grid gap-12 md:grid-cols-2">
          <div>
            <h2 id="bp-title" className="text-h2">
              Best practices
            </h2>
            <p className="mt-2 text-muted">What we hold to on every engagement</p>
            <ul className="mt-6 space-y-5">
              {s.bestPractices.map((b) => (
                <li key={b.title} className="flex gap-4">
                  <Lightbulb aria-hidden className="mt-0.5 h-6 w-6 flex-none text-[#b45309]" />
                  <div>
                    <h3 className="font-semibold text-ink">{b.title}</h3>
                    <p className="mt-1">{b.body}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="text-h2">Common pitfalls</h2>
            <p className="mt-2 text-muted">Mistakes we help clients avoid</p>
            <ul className="mt-6 space-y-5">
              {s.pitfalls.map((p) => (
                <li key={p} className="flex gap-4">
                  <AlertTriangle aria-hidden className="mt-0.5 h-6 w-6 flex-none text-[#b54708]" />
                  <p>{p}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section aria-labelledby="rel-title" className="section-y bg-surface-alt">
          <div className="container-site">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <h2 id="rel-title" className="text-h2">
                Related success stories
              </h2>
              <ArrowLink href="/case-studies/">All success stories</ArrowLink>
            </div>
            <ul className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {related.map((c) => (
                <li key={c.slug}>
                  <CaseCard c={c} />
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <CtaBand
        title={s.cta.title}
        body={s.cta.body}
        primary={{ label: "Book a discovery conversation", href: "/contact/" }}
        secondary={{ label: "See engagement models", href: "/engagement-models/" }}
      />
    </>
  );
}
