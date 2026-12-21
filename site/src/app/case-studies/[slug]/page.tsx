import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { content, getCaseStudy, getService, hasValue, OG, SITE_URL } from "@/lib/content";
import { CtaBand, PageHero } from "@/components/sections/blocks";
import { ButtonLink, JsonLd } from "@/components/ui";
import Tabs from "@/components/ui/Tabs";
import {
  ChallengePanel,
  InsightsPanel,
  OverviewPanel,
  ProcessPanel,
  ResultsPanel,
  SolutionPanel,
} from "@/features/case-studies/CaseStudyPanels";

function clip(t: string, n = 158) {
  return t.length <= n ? t : t.slice(0, t.lastIndexOf(" ", n - 1)).replace(/[,;:.]$/, "") + "...";
}

export function generateStaticParams() {
  return content.caseStudies.items.map((c) => ({ slug: c.slug }));
}
export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const c = getCaseStudy(slug);
  if (!c) return {};
  return {
    title: { absolute: `${c.title} | Duanamize` },
    description: clip(c.executiveSummary),
    alternates: { canonical: `/case-studies/${c.slug}/` },
    openGraph: { images: OG, url: `/case-studies/${c.slug}/`, type: "article" },
  };
}

export default async function CaseStudyPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const c = getCaseStudy(slug);
  if (!c) notFound();
  // Headline facts. ROI appears only once approved under the ROI rule (roi is null until then).
  const facts = [
    ...(c.roi ? [{ label: "ROI", value: c.roi }] : []),
    { label: "Result", value: c.result },
    { label: "Duration", value: c.duration },
    ...(c.status !== c.result ? [{ label: "Status", value: c.status }] : []),
  ].filter((f) => hasValue(f.value));
  const ld = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: c.detailTitle,
    description: c.executiveSummary,
    url: `${SITE_URL}/case-studies/${c.slug}/`,
    author: { "@type": "Organization", name: content.site.name },
    publisher: {
      "@type": "Organization",
      name: content.site.name,
      logo: { "@type": "ImageObject", url: `${SITE_URL}/images/logo.png` },
    },
  };

  const tabs = [
    { id: "overview", label: "Overview", panel: <OverviewPanel c={c} /> },
    { id: "challenge", label: "Challenge", panel: <ChallengePanel c={c} /> },
    { id: "solution", label: "Solution", panel: <SolutionPanel c={c} /> },
    c.process && { id: "process", label: "Process", panel: <ProcessPanel c={c} /> },
    { id: "results", label: "Results", panel: <ResultsPanel c={c} /> },
    c.insights && { id: "insights", label: "Insights", panel: <InsightsPanel c={c} /> },
  ].filter((t) => !!t);

  return (
    <>
      <JsonLd data={ld} />
      <PageHero
        eyebrow={c.industry}
        title={c.detailTitle}
        lead={c.executiveSummary}
        image={c.image}
        imageAlt={c.imageAlt}
        crumbs={[
          { label: "Home", href: "/" },
          { label: "Success stories", href: "/case-studies/" },
          { label: c.title },
        ]}
      />
      <section aria-label="Quick facts" className="border-b border-line">
        <dl
          className={`container-site grid grid-cols-2 gap-6 py-10 ${facts.length > 3 ? "md:grid-cols-4" : "md:grid-cols-3"}`}
        >
          {facts.map((f) => (
            <div key={f.label} className="flex flex-col-reverse gap-1 border-t-2 border-navy pt-4">
              <dt className="eyebrow !text-muted">{f.label}</dt>
              <dd className="font-display text-[clamp(1.25rem,1.1rem+0.8vw,1.75rem)] font-bold leading-snug text-navy">
                {f.value}
              </dd>
            </div>
          ))}
        </dl>
      </section>
      <section aria-labelledby="detail-title" className="section-y">
        <div className="container-site">
          <h2 id="detail-title" className="sr-only">
            Case study detail
          </h2>
          <Tabs label="Case study sections" variant="underline" items={tabs} />
          <aside
            aria-labelledby={`quote-${c.slug}`}
            className="mt-14 grid items-center gap-8 overflow-hidden rounded-[var(--radius-card)] bg-gradient-to-br from-navy to-ink p-8 text-white md:grid-cols-[1.4fr_1fr] md:p-10"
          >
            <div>
              <p className="eyebrow !text-green">Facing a similar challenge?</p>
              <h2 id={`quote-${c.slug}`} className="text-h2 mt-2 !text-white">
                Start with one process and one number
              </h2>
              <p className="mt-3 text-white/85">
                Tell us the process that matters most. We reply within one working day.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <ButtonLink href="/contact/#enquiry" variant="light" track="cta_quote_case">
                  Tell us about your process
                </ButtonLink>
                <ButtonLink href="/contact/" variant="onDark" track="cta_consult_case">
                  Book a discovery conversation
                </ButtonLink>
              </div>
            </div>
            <dl className="grid grid-cols-2 gap-4">
              {facts.map((f) => (
                <div key={f.label} className="rounded-xl bg-white/10 p-4 ring-1 ring-white/15">
                  <dt className="text-xs font-semibold uppercase tracking-wide text-white/70">{f.label}</dt>
                  <dd className="mt-1 font-display text-lg font-bold leading-snug text-green">{f.value}</dd>
                </div>
              ))}
            </dl>
          </aside>
          <div className="mt-14 border-t border-line pt-8">
            <h2 className="eyebrow mb-3 !text-ink">Related services</h2>
            <ul className="flex flex-wrap gap-3">
              {c.relatedServices.map((s) => {
                const svc = getService(s);
                return svc ? (
                  <li key={s}>
                    <Link href={`/services/${s}/`} className="tag min-h-11 !px-4 font-semibold hover:bg-green">
                      {svc.navTitle}
                    </Link>
                  </li>
                ) : null;
              })}
            </ul>
          </div>
        </div>
      </section>
      <CtaBand
        title={content.caseStudies.closing.title}
        body={content.caseStudies.closing.body}
        primary={{ label: "Book a discovery conversation", href: "/contact/" }}
        secondary={{ label: "More success stories", href: "/case-studies/" }}
      />
    </>
  );
}
