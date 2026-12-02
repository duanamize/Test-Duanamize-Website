import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Layers } from "lucide-react";
import { badgeIcon } from "@/components/badgeIcon";
import { content, OG } from "@/lib/content";
import { ArrowLink, ButtonLink, IconList, Picture, SectionHeader, Tags } from "@/components/ui";
import { CtaBand, StatBand } from "@/components/blocks";
import { CaseCard } from "@/components/cards";
import { serviceIcon } from "@/components/icons";
import Tabs from "@/components/Tabs";
import Carousel from "@/components/Carousel";

const { home, services, approach, caseStudies, engagement, about } = content;

export const metadata: Metadata = {
  title: { absolute: "Duanamize Global Services | Technology & Management Consulting" },
  description: content.site.description ?? undefined,
  alternates: { canonical: "/" },
  openGraph: { images: OG, url: "/", title: "Duanamize Global Services | Technology & Management Consulting" },
};

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-b from-blue-tint to-white">
        <div className="container-site grid items-center gap-8 pb-12 pt-10 md:grid-cols-[1.15fr_1fr] md:pt-14 lg:gap-12 lg:grid-cols-[1.1fr_1fr] lg:pb-20">
          <div className="min-w-0">
            <p className="eyebrow mb-4">{home.hero.eyebrow}</p>
            <h1 className="text-display">{home.hero.title}</h1>
            <p className="text-lead mt-5 max-w-xl">{home.hero.lead}</p>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
              <ButtonLink href={home.hero.primaryCta.href} track="cta_hero">{home.hero.primaryCta.label}</ButtonLink>
              <ArrowLink href={home.hero.secondaryCta.href}>{home.hero.secondaryCta.label}</ArrowLink>
            </div>
            <ul className="mt-8 flex flex-wrap gap-x-5 gap-y-2 text-sm font-medium text-ink">
              {home.badges.map((b) => {
                const I = badgeIcon(b);
                return <li key={b} className="flex items-center gap-1.5"><I aria-hidden className="h-4 w-4 text-navy" />{b}</li>;
              })}
            </ul>
          </div>
          <div className="min-w-0">
            <Picture src={home.hero.image} alt="Two professionals walking through an office lined with digital data displays" priority sizes="(min-width: 768px) 46vw, 100vw" imgClassName="aspect-[4/3] w-full rounded-[var(--radius-card)] object-cover shadow-[var(--shadow-card-hover)] lg:aspect-[5/4]" />
            <ul className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-3 md:grid-cols-1 lg:grid-cols-3" aria-label="Service models">
              {home.serviceModels.map((m) => (
                <li key={m.label}>
                  <Link href={m.href} className="card card-link flex h-full flex-col p-3.5">
                    <span className="text-sm font-semibold text-ink">{m.label}</span>
                    <span className="text-sm text-muted">{m.detail}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Impact */}
      <section aria-labelledby="impact-title" className="border-y border-line">
        <div className="container-site py-12">
          <h2 id="impact-title" className="sr-only">Our impact</h2>
          <StatBand stats={home.stats} />
        </div>
      </section>

      {/* Services: pill tab switcher */}
      <section aria-labelledby="services-title" className="section-y">
        <div className="container-site">
          <SectionHeader id="services-title" eyebrow={home.servicesIntro.eyebrow} title={home.servicesIntro.title} body={home.servicesIntro.body} />
          <div className="mt-10">
            <Tabs
              label="Services"
              items={services.map((s) => {
                const Icon = serviceIcon[s.slug];
                return {
                  id: s.slug,
                  label: s.navTitle,
                  panel: (
                    <div className="grid gap-8 rounded-[var(--radius-card)] bg-surface-alt p-6 md:p-10 lg:grid-cols-[1.1fr_1fr]">
                      <div>
                        <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-white text-navy"><Icon aria-hidden className="h-6 w-6" strokeWidth={1.75} /></span>
                        <h3 className="text-h3 mt-5">{s.title}</h3>
                        <p className="mt-3">{s.short}</p>
                        <p className="mt-4 text-sm font-semibold text-muted">{s.priceFrom}</p>
                        <ArrowLink href={`/services/${s.slug}/`} className="mt-4">Learn more about {s.navTitle}</ArrowLink>
                      </div>
                      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
                        <div>
                          <h4 className="eyebrow mb-3 !text-ink">Key capabilities</h4>
                          <IconList items={s.keyCapabilities} icon={Layers} tone="blue" />
                        </div>
                        <div>
                          <h4 className="eyebrow mb-3 !text-ink">Technologies</h4>
                          <Tags items={s.technologies} />
                        </div>
                      </div>
                    </div>
                  ),
                };
              })}
            />
          </div>
          <div className="mt-8"><ArrowLink href="/services/">View all services</ArrowLink></div>
        </div>
      </section>

      {/* Differentiator: dark band */}
      <section aria-labelledby="diff-title" className="bg-ink text-white">
        <div className="container-site section-y grid items-center gap-12 md:grid-cols-[1.2fr_1fr] lg:grid-cols-2">
          <div>
            <SectionHeader id="diff-title" eyebrow={home.differentiator.eyebrow} title={home.differentiator.title} body={home.differentiator.body} onDark />
            <dl className="mt-8 grid gap-6 sm:grid-cols-2">
              {about.advantages.map((a) => (
                <div key={a.title}>
                  <dt className="font-display font-semibold text-green">{a.title}</dt>
                  <dd className="mt-1 text-white/85">{a.body}</dd>
                </div>
              ))}
            </dl>
            <ButtonLink href={home.differentiator.cta.href} variant="onDark" className="mt-10">{home.differentiator.cta.label}</ButtonLink>
          </div>
          <TechPlusManagement />
        </div>
      </section>

      {/* Process strip */}
      <section aria-labelledby="process-title" className="section-y">
        <div className="container-site">
          <SectionHeader id="process-title" eyebrow={home.approachIntro.eyebrow} title={home.approachIntro.title} body={home.approachIntro.body} />
          <ol className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {approach.phases.map((p) => (
              <li key={p.step} className="relative border-t-2 border-navy pt-5">
                <p className="eyebrow">Step {p.step} &middot; {p.duration}</p>
                <h3 className="mt-2 text-lg font-semibold">{p.title}</h3>
                <p className="mt-2 text-sm">{p.description}</p>
              </li>
            ))}
          </ol>
          <div className="mt-8"><ArrowLink href="/approach/">See the full approach</ArrowLink></div>
        </div>
      </section>

      {/* Case studies carousel */}
      <section aria-labelledby="cases-title" className="section-y bg-surface-alt">
        <div className="container-site">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeader id="cases-title" eyebrow={home.caseStudiesIntro.eyebrow} title={home.caseStudiesIntro.title} body={home.caseStudiesIntro.body} />
            <ArrowLink href="/case-studies/">All success stories</ArrowLink>
          </div>
          <div className="mt-10">
            <Carousel label="Success stories" slides={caseStudies.items.map((c) => ({ id: c.slug, node: <CaseCard c={c} /> }))} />
          </div>
        </div>
      </section>

      {/* Engagement teaser */}
      <section aria-labelledby="eng-title" className="section-y">
        <div className="container-site">
          <SectionHeader id="eng-title" eyebrow={home.engagementIntro.eyebrow} title={home.engagementIntro.title} body={home.engagementIntro.body} />
          <ul className="mt-10 grid gap-6 md:grid-cols-3">
            {engagement.models.map((m) => (
              <li key={m.name}>
                <Link href={`/engagement-models/#${slugify(m.name)}`} className="card card-link group flex h-full flex-col p-6">
                  <h3 className="text-h3">{m.name}</h3>
                  <p className="mt-1 text-sm font-semibold text-navy">{m.subtitle}</p>
                  <p className="mt-4 font-display text-2xl font-bold text-ink">{m.price} <span className="text-base font-medium text-muted">{m.priceUnit}</span></p>
                  <p className="mt-3 flex-1 text-sm">{m.summary}</p>
                  <span className="mt-5 inline-flex items-center gap-1.5 font-semibold text-action">Compare models <ArrowRight aria-hidden className="h-4 w-4 transition-transform group-hover:translate-x-1" /></span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand title={home.closing.title} body={home.closing.body} primary={home.closing.primaryCta} secondary={home.closing.secondaryCta} />
    </>
  );
}

function slugify(s: string) {
  return s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}

/** Original diagram: Technology + Management = Complete business transformation (About pillar copy). */
function TechPlusManagement() {
  return (
    <figure className="mx-auto w-full max-w-md">
      <svg viewBox="0 0 400 300" role="img" aria-labelledby="tpm-title" className="h-auto w-full">
        <title id="tpm-title">Technology plus management equals complete business transformation</title>
        <circle cx="140" cy="130" r="100" fill="#248ECB" fillOpacity="0.35" stroke="#248ECB" strokeWidth="2" />
        <circle cx="260" cy="130" r="100" fill="#BCE2B1" fillOpacity="0.3" stroke="#BCE2B1" strokeWidth="2" />
        <text x="95" y="135" textAnchor="middle" fill="#fff" fontSize="17" fontWeight="600" fontFamily="var(--font-display)">Technology</text>
        <text x="305" y="135" textAnchor="middle" fill="#fff" fontSize="17" fontWeight="600" fontFamily="var(--font-display)">Management</text>
        <text x="200" y="128" textAnchor="middle" fill="#fff" fontSize="13" fontWeight="600">Business</text>
        <text x="200" y="145" textAnchor="middle" fill="#fff" fontSize="13" fontWeight="600">outcome</text>
      </svg>
      <figcaption className="mt-3 text-center text-sm text-white/80">Technology + Management = Complete business transformation</figcaption>
    </figure>
  );
}
