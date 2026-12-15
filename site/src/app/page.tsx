import type { Metadata } from "next";
import { badgeIcon } from "@/components/badgeIcon";
import { content, OG } from "@/lib/content";
import { ArrowLink, ButtonLink, Picture, SectionHeader } from "@/components/ui";
import { CtaBand, StatBand } from "@/components/blocks";
import { CaseCard, ServiceCard } from "@/components/cards";
import Carousel from "@/components/Carousel";
import SparkField from "@/components/SparkField";

const { home, services, approach, caseStudies } = content;
const featured = home.featuredCases.map((s) => caseStudies.items.find((c) => c.slug === s)).filter((c) => c !== undefined);
const HOME_TITLE = "Duanamize Global Services | Process Excellence, AI Products and AI Ops";

export const metadata: Metadata = {
  title: { absolute: HOME_TITLE },
  description: content.site.description ?? undefined,
  alternates: { canonical: "/" },
  openGraph: { images: OG, url: "/", title: HOME_TITLE },
};

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-b from-blue-tint to-white">
        <SparkField />
        <div className="container-site relative z-10 grid items-center gap-8 pb-12 pt-10 md:grid-cols-[1.15fr_1fr] md:pt-14 lg:gap-12 lg:grid-cols-[1.1fr_1fr] lg:pb-20">
          <div className="min-w-0">
            <p className="eyebrow mb-4">{home.hero.eyebrow}</p>
            <h1 className="text-display">{home.hero.title}</h1>
            <p className="text-lead mt-5 max-w-xl">{home.hero.lead}</p>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
              <ButtonLink href={home.hero.primaryCta.href} track="cta_hero">{home.hero.primaryCta.label}</ButtonLink>
              <ArrowLink href={home.hero.secondaryCta.href}>{home.hero.secondaryCta.label}</ArrowLink>
            </div>
            <ul className="mt-8 flex flex-wrap gap-x-5 gap-y-2 text-sm font-medium text-ink" aria-label="Credentials">
              {home.badges.map((b) => {
                const I = badgeIcon(b);
                return <li key={b} className="flex items-center gap-1.5"><I aria-hidden className="h-4 w-4 text-navy" />{b}</li>;
              })}
            </ul>
          </div>
          <div className="min-w-0">
            <Picture src={home.hero.image} alt="Two professionals walking through an office lined with digital data displays" priority sizes="(min-width: 768px) 46vw, 100vw" imgClassName="aspect-[4/3] w-full rounded-[var(--radius-card)] object-cover shadow-[var(--shadow-card-hover)] lg:aspect-[5/4]" />
          </div>
        </div>
      </section>

      {/* Impact */}
      <section aria-labelledby="impact-title" className="border-y border-line">
        <div className="container-site py-12">
          <h2 id="impact-title" className="sr-only">Our impact</h2>
          <StatBand stats={home.stats} note={home.statsNote} />
        </div>
      </section>

      {/* Services: pill tab switcher */}
      <section aria-labelledby="services-title" className="section-y">
        <div className="container-site">
          <SectionHeader id="services-title" eyebrow={home.servicesIntro.eyebrow} title={home.servicesIntro.title} body={home.servicesIntro.body} />
          <ul className="mt-10 grid gap-6 md:grid-cols-3">
            {services.map((s) => <li key={s.slug}><ServiceCard s={s} /></li>)}
          </ul>
          <p className="text-lead mt-8 max-w-3xl font-medium text-ink">{home.servicesIntro.footnote}</p>
          <div className="mt-8"><ArrowLink href="/services/">View all services</ArrowLink></div>
        </div>
      </section>

      {/* Why Duanamize: dark band */}
      <section aria-labelledby="diff-title" className="bg-ink text-white">
        <div className="container-site section-y">
          <SectionHeader id="diff-title" eyebrow={home.differentiator.eyebrow} title={home.differentiator.title} body={home.differentiator.body} onDark />
          <dl className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {home.differentiator.points.map((a) => (
              <div key={a.title} className="border-t-2 border-green pt-4">
                <dt className="font-display text-lg font-semibold text-green">{a.title}</dt>
                <dd className="mt-2 text-white/85">{a.body}</dd>
              </div>
            ))}
          </dl>
          <ButtonLink href={home.differentiator.cta.href} variant="onDark" className="mt-10">{home.differentiator.cta.label}</ButtonLink>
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
          <div className="mt-8"><ArrowLink href={home.approachIntro.cta.href}>{home.approachIntro.cta.label}</ArrowLink></div>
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
            <Carousel label="Success stories" slides={featured.map((c) => ({ id: c.slug, node: <CaseCard c={c} /> }))} />
          </div>
        </div>
      </section>

      <CtaBand title={home.closing.title} body={home.closing.body} primary={home.closing.primaryCta} secondary={home.closing.secondaryCta} />
    </>
  );
}
