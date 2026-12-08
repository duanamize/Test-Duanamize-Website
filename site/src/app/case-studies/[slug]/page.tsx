import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowDown, ArrowRight, ArrowUpRight, Cpu, Database, FileText, Gem, Globe2, Hammer, Lightbulb, MessageSquareQuote, Network, Rocket, Search, Sparkles, ThumbsUp, TrendingDown, Trophy, TriangleAlert, Users, Workflow, type LucideIcon } from "lucide-react";
import { content, getCaseStudy, getService, OG, SITE_URL } from "@/lib/content";
import { CtaBand, PageHero } from "@/components/blocks";
import { ButtonLink, IconList, JsonLd, Tags, toneText, type Tone } from "@/components/ui";
import Tabs from "@/components/Tabs";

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

const CHALLENGE_STYLE: Record<string, { tone: Tone; icon: LucideIcon; bar: string; tint: string }> = {
  "Business Impact": { tone: "red", icon: TrendingDown, bar: "border-t-[#d92d20]", tint: "bg-[#fef3f2]" },
  "Technical Challenges": { tone: "orange", icon: Cpu, bar: "border-t-[#f97316]", tint: "bg-[#fff6ed]" },
  "Organizational Challenges": { tone: "blue", icon: Users, bar: "border-t-[#1d6fb8]", tint: "bg-[#eff6ff]" },
  "Market Pressures": { tone: "purple", icon: Globe2, bar: "border-t-[#8b5cf6]", tint: "bg-[#f5f3ff]" },
};
const SOLUTION_STYLE: Record<string, { tone: Tone; icon: LucideIcon }> = {
  "Key Innovations": { tone: "amber", icon: Lightbulb },
  "Technology Stack": { tone: "blue", icon: Cpu },
  "Competitive Differentiators": { tone: "purple", icon: Trophy },
};
const FRAMEWORK = [
  { bg: "bg-[#eaf3fa]", ring: "ring-[#b9d7ef]", tone: "blue" as Tone, icon: Users },
  { bg: "bg-[#eef7ec]", ring: "ring-[#c6e5bf]", tone: "green" as Tone, icon: Workflow },
  { bg: "bg-[#fff6e6]", ring: "ring-[#f6d9a8]", tone: "amber" as Tone, icon: Rocket },
  { bg: "bg-[#f4effd]", ring: "ring-[#d9c9f6]", tone: "purple" as Tone, icon: Network },
];
const ENGAGEMENT_STYLE: Record<string, { tone: Tone; icon: LucideIcon }> = {
  "Research Methods": { tone: "teal", icon: Search },
  "Data Sources": { tone: "blue", icon: Database },
  "Key Stakeholders": { tone: "purple", icon: Users },
};

function GroupTitle({ icon: Icon, tone, children }: { icon: LucideIcon; tone: Tone; children: React.ReactNode }) {
  return (
    <h4 className="mb-3 flex items-center gap-2 font-display text-base font-semibold text-ink">
      <Icon aria-hidden className={`h-5 w-5 ${toneText[tone]}`} strokeWidth={2} />
      {children}
    </h4>
  );
}

export default async function CaseStudyPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const c = getCaseStudy(slug);
  if (!c) notFound();
  const hasRoi = /%$/.test(c.quickFacts.roi);
  const facts = [
    { label: hasRoi ? "ROI achieved" : "Status", value: c.quickFacts.roi },
    { label: "Project duration", value: c.quickFacts.timeline },
    { label: "Team size", value: c.quickFacts.teamSize },
    { label: "Investment", value: c.quickFacts.investment },
  ];
  const ld = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: c.detailTitle,
    description: c.executiveSummary,
    url: `${SITE_URL}/case-studies/${c.slug}/`,
    author: { "@type": "Organization", name: content.site.name },
    publisher: { "@type": "Organization", name: content.site.name, logo: { "@type": "ImageObject", url: `${SITE_URL}/images/logo.png` } },
  };

  const tabs = [
    {
      id: "overview", label: "Overview",
      panel: (
        <div className="grid gap-8 lg:grid-cols-[1.4fr_1fr]">
          <div>
            <h3 className="text-h3">Executive summary</h3>
            <p className="mt-3">{c.executiveSummary}</p>
            <h4 className="eyebrow mb-3 mt-8 !text-ink">Key technologies</h4>
            <Tags items={c.keyTechnologies} />
            <h4 className="eyebrow mb-2 mt-8 !text-ink">Vertical applications</h4>
            <p className="mb-3 text-sm">{c.verticalsIntro}</p>
            <Tags items={c.verticals} />
          </div>
          <div className="rounded-xl bg-surface-alt p-6">
            <h3 className="eyebrow mb-4 !text-ink">Client profile</h3>
            <dl className="space-y-3">
              {Object.entries(c.clientProfile).map(([k, v]) => (
                <div key={k}><dt className="text-sm text-muted">{k}</dt><dd className="font-semibold text-ink">{v}</dd></div>
              ))}
            </dl>
          </div>
        </div>
      ),
    },
    {
      id: "challenge", label: "Challenge",
      panel: (
        <div>
          <h3 className="text-h3">{c.challenge.title}</h3>
          <p className="mt-3 max-w-3xl">{c.challenge.body}</p>
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {c.challenge.groups.map((g) => {
              const st = CHALLENGE_STYLE[g.title] ?? { tone: "navy" as Tone, icon: TriangleAlert, bar: "border-t-navy", tint: "bg-surface-alt" };
              return (
                <div key={g.title} className={`rounded-[var(--radius-card)] border-t-4 ${st.bar} ${st.tint} p-5 md:p-6`}>
                  <GroupTitle icon={st.icon} tone={st.tone}>{g.title}</GroupTitle>
                  <IconList items={g.items} dot tone={st.tone} className="text-[0.95rem]" />
                </div>
              );
            })}
          </div>
        </div>
      ),
    },
    {
      id: "solution", label: "Solution",
      panel: (
        <div>
          <h3 className="text-h3">{c.solution.title}</h3>
          <p className="mt-3 max-w-3xl">{c.solution.body}</p>
          <p className="mt-4 max-w-3xl rounded-xl border-l-4 border-navy bg-blue-tint p-4"><span className="font-semibold text-ink">Methodology: </span>{c.solution.methodology}</p>
          <div className="mt-8 grid gap-8 md:grid-cols-3">
            {c.solution.groups.map((g) => {
              const st = SOLUTION_STYLE[g.title] ?? { tone: "navy" as Tone, icon: ArrowRight };
              return (
                <div key={g.title}>
                  <GroupTitle icon={st.icon} tone={st.tone}>{g.title}</GroupTitle>
                  {g.title === "Technology Stack" ? <Tags items={g.items} /> : <IconList items={g.items} icon={g.title === "Key Innovations" ? Sparkles : Trophy} tone={st.tone} className="text-[0.95rem]" />}
                </div>
              );
            })}
          </div>
          <h4 className="text-h3 mt-12">Transformation framework</h4>
          <div className="mt-6 grid gap-5 sm:grid-cols-2">
            {c.solution.framework.map((f, i) => {
              const st = FRAMEWORK[i % FRAMEWORK.length];
              const Icon = st.icon;
              return (
                <div key={f.title} className={`rounded-[var(--radius-card)] ${st.bg} p-5 ring-1 ${st.ring} md:p-6`}>
                  <div className="flex items-center gap-3">
                    <span className={`flex h-10 w-10 flex-none items-center justify-center rounded-xl bg-white ${toneText[st.tone]}`}><Icon aria-hidden className="h-5 w-5" /></span>
                    <h5 className="font-display font-semibold text-ink">{f.title}</h5>
                  </div>
                  <IconList items={f.items} icon={ArrowRight} tone={st.tone} className="mt-4 text-[0.95rem]" />
                </div>
              );
            })}
          </div>
        </div>
      ),
    },
    {
      id: "process", label: "Process",
      panel: (
        <div>
          <h3 className="text-h3">Implementation methodology</h3>
          <ol className="mt-6 space-y-6">
            {c.process.phases.map((p, i) => (
              <li key={p.title} className="card grid gap-6 p-6 md:grid-cols-[12rem_1fr_1fr]">
                <div>
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-navy font-bold text-white">{i + 1}</span>
                  <h4 className="mt-3 font-display font-semibold text-ink">{p.title}</h4>
                  <p className="text-sm text-muted">{p.duration}</p>
                </div>
                <div>
                  <GroupTitle icon={Hammer} tone="navy">Key activities</GroupTitle>
                  <IconList items={p.activities} dot tone="navy" className="text-[0.95rem]" />
                </div>
                <div>
                  <GroupTitle icon={FileText} tone="blue">Deliverables</GroupTitle>
                  <IconList items={p.deliverables} icon={FileText} tone="blue" className="text-[0.95rem]" />
                </div>
              </li>
            ))}
          </ol>
          <h3 className="text-h3 mt-12">Data collection and stakeholder engagement</h3>
          <div className="mt-6 grid gap-8 md:grid-cols-3">
            {c.process.engagement.map((g) => {
              const st = ENGAGEMENT_STYLE[g.title] ?? { tone: "navy" as Tone, icon: ArrowRight };
              return (
                <div key={g.title}>
                  <GroupTitle icon={st.icon} tone={st.tone}>{g.title}</GroupTitle>
                  <IconList items={g.items} dot tone={st.tone} className="text-[0.95rem]" />
                </div>
              );
            })}
          </div>
          <h3 className="text-h3 mt-12">Implementation challenges and solutions</h3>
          <ul className="mt-6 space-y-4">
            {c.process.challenges.map((p) => (
              <li key={p.challenge} className="grid gap-3 rounded-[var(--radius-card)] border border-line bg-white p-5 md:grid-cols-[1fr_auto_1fr] md:items-center md:gap-5">
                <p className="flex gap-3"><TriangleAlert aria-hidden className="mt-0.5 h-5 w-5 flex-none text-[#c0262d]" /><span><span className="sr-only">Challenge: </span>{p.challenge}</span></p>
                <ArrowRight aria-hidden className="hidden h-5 w-5 text-muted md:block" />
                <p className="flex gap-3"><Lightbulb aria-hidden className="mt-0.5 h-5 w-5 flex-none text-[#1e7b34]" /><span><span className="sr-only">How we solved it: </span>{p.solution}</span></p>
              </li>
            ))}
          </ul>
        </div>
      ),
    },
    {
      id: "results", label: "Results",
      panel: (
        <div>
          <h3 className="text-h3">Quantitative results</h3>
          <ul className="mt-6 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {c.results.metrics.map((m) => (
              <li key={m.name} className="card flex flex-col p-5 md:p-6">
                <h4 className="font-semibold text-ink">{m.name}</h4>
                <dl className="mt-4 flex flex-1 flex-wrap items-end gap-x-4 gap-y-3">
                  <div>
                    <dt className="text-xs font-semibold uppercase tracking-wide text-muted">Before</dt>
                    <dd className="font-display text-[clamp(1.375rem,1.2rem+0.8vw,1.75rem)] font-bold leading-tight text-[#c0262d]">{m.before}</dd>
                  </div>
                  <ArrowRight aria-hidden className="mb-2 h-5 w-5 text-muted" />
                  <div>
                    <dt className="text-xs font-semibold uppercase tracking-wide text-muted">After</dt>
                    <dd className="font-display text-[clamp(1.375rem,1.2rem+0.8vw,1.75rem)] font-bold leading-tight text-[#1e7b34]">{m.after}</dd>
                  </div>
                </dl>
                <p className="mt-5 inline-flex w-fit items-center gap-2 rounded-full bg-[#dcf5e3] px-4 py-2 font-display text-lg font-bold text-[#14532d] ring-1 ring-[#a7e3b8]">
                  {/reduction|decrease/i.test(m.improvement) ? <ArrowDown aria-hidden className="h-5 w-5" /> : <ArrowUpRight aria-hidden className="h-5 w-5" />}
                  <span><span className="sr-only">Improvement: </span>{m.improvement}</span>
                </p>
              </li>
            ))}
          </ul>
          <div className="mt-10 grid gap-8 md:grid-cols-2">
            <div className="rounded-[var(--radius-card)] bg-[#f4effd] p-6">
              <GroupTitle icon={Sparkles} tone="purple">Qualitative impact</GroupTitle>
              <IconList items={c.results.qualitative} icon={Sparkles} tone="purple" className="text-[0.95rem]" />
            </div>
            <div className="rounded-[var(--radius-card)] bg-[#e8f6f6] p-6">
              <GroupTitle icon={Gem} tone="teal">Long-term business value</GroupTitle>
              <IconList items={c.results.longTerm} icon={Gem} tone="teal" className="text-[0.95rem]" />
            </div>
          </div>
          {"testimonial" in c.results && c.results.testimonial && (
            <figure className="mt-10 rounded-[var(--radius-card)] bg-ink p-8 text-white md:p-10">
              <MessageSquareQuote aria-hidden className="h-9 w-9 text-green" />
              <blockquote className="mt-4 text-lead text-white">&ldquo;{c.results.testimonial.quote}&rdquo;</blockquote>
              <figcaption className="mt-5"><span className="font-semibold text-white">{c.results.testimonial.name}</span><span className="block text-sm text-white/75">{c.results.testimonial.role}, {c.clientProfile.Organization}</span></figcaption>
            </figure>
          )}
        </div>
      ),
    },
    {
      id: "insights", label: "Insights",
      panel: (
        <div>
          <div className="max-w-3xl">
            <p className="eyebrow">Lessons from this engagement</p>
            <h3 className="text-h3 mt-2">{hasRoi ? `What we learned delivering ${c.quickFacts.roi} ROI in ${c.quickFacts.timeline}` : "What we learned from this engagement"}</h3>
          </div>
          <div className="mt-8 grid gap-5 lg:grid-cols-3">
            <div className="rounded-[var(--radius-card)] border-t-4 border-t-[#1e7b34] bg-[#eef7ec] p-6">
              <GroupTitle icon={ThumbsUp} tone="green">What worked well</GroupTitle>
              <IconList items={c.insights.worked} icon={ThumbsUp} tone="green" className="text-[0.95rem]" />
            </div>
            <div className="rounded-[var(--radius-card)] border-t-4 border-t-[#d97706] bg-[#fff6e6] p-6">
              <GroupTitle icon={TriangleAlert} tone="amber">Key challenges</GroupTitle>
              <IconList items={c.insights.challenges} icon={TriangleAlert} tone="amber" className="text-[0.95rem]" />
            </div>
            <div className="rounded-[var(--radius-card)] border-t-4 border-t-[#1d6fb8] bg-[#eaf3fa] p-6">
              <GroupTitle icon={Lightbulb} tone="blue">Recommendations</GroupTitle>
              <IconList items={c.insights.recommendations} icon={Lightbulb} tone="blue" className="text-[0.95rem]" />
            </div>
          </div>
          <h3 className="text-h3 mt-12">Strategic insights for leadership</h3>
          <ol className="mt-6 grid gap-5 md:grid-cols-2">
            {c.insights.leadership.map((p, i) => (
              <li key={p.slice(0, 40)} className="relative rounded-[var(--radius-card)] border-l-4 border-navy bg-white p-6 pl-[4.75rem] shadow-[var(--shadow-card)]">
                <span aria-hidden className="absolute left-5 top-5 font-display text-3xl font-bold leading-none text-brand-blue">{String(i + 1).padStart(2, "0")}</span>
                <p className="text-[1.02rem] leading-relaxed text-ink">{p}</p>
              </li>
            ))}
          </ol>
          <aside aria-labelledby={`quote-${c.slug}`} className="mt-12 grid items-center gap-8 overflow-hidden rounded-[var(--radius-card)] bg-gradient-to-br from-navy to-ink p-8 text-white md:grid-cols-[1.4fr_1fr] md:p-10">
            <div>
              <p className="eyebrow !text-green">Facing a similar challenge?</p>
              <h3 id={`quote-${c.slug}`} className="text-h2 mt-2 !text-white">Get a tailored proposal</h3>
              <p className="mt-3 text-white/85">Tell us about your {c.industry ? c.industry.toLowerCase() : ""} challenge. We respond within 2 hours, 24/7, and propose a next step within 2 business days.</p>
              <div className="mt-6 flex flex-wrap gap-3">
                <ButtonLink href="/contact/#enquiry" variant="light" track="cta_quote_case">Get a quote</ButtonLink>
                <ButtonLink href="/contact/" variant="onDark" track="cta_consult_case">Book a free consultation</ButtonLink>
              </div>
            </div>
            <dl className="grid grid-cols-2 gap-4">
              {facts.map((f) => (
                <div key={f.label} className="rounded-xl bg-white/10 p-4 ring-1 ring-white/15">
                  <dt className="text-xs font-semibold uppercase tracking-wide text-white/70">{f.label}</dt>
                  <dd className="mt-1 font-display text-xl font-bold text-green">{f.value}</dd>
                </div>
              ))}
            </dl>
          </aside>
        </div>
      ),
    },
  ];

  return (
    <>
      <JsonLd data={ld} />
      <PageHero
        eyebrow={c.industry ?? undefined}
        title={c.detailTitle}
        lead={c.executiveSummary}
        image={c.image}
        imageAlt={"imageAlt" in c && typeof c.imageAlt === "string" ? c.imageAlt : ""}
        crumbs={[{ label: "Home", href: "/" }, { label: "Success stories", href: "/case-studies/" }, { label: c.title }]}
      />
      <section aria-label="Quick facts" className="border-b border-line">
        <dl className="container-site grid grid-cols-2 gap-6 py-10 md:grid-cols-4">
          {facts.map((f) => (
            <div key={f.label} className="flex flex-col-reverse gap-1 border-t-2 border-navy pt-4">
              <dt className="eyebrow !text-muted">{f.label}</dt>
              <dd className="font-display text-[clamp(1.75rem,1.4rem+1.5vw,2.5rem)] font-bold text-navy">{f.value}</dd>
            </div>
          ))}
        </dl>
      </section>
      <section aria-labelledby="detail-title" className="section-y">
        <div className="container-site">
          <h2 id="detail-title" className="sr-only">Case study detail</h2>
          <Tabs label="Case study sections" variant="underline" items={tabs} />
          <div className="mt-14 border-t border-line pt-8">
            <h2 className="eyebrow mb-3 !text-ink">Related services</h2>
            <ul className="flex flex-wrap gap-3">
              {c.relatedServices.map((s) => {
                const svc = getService(s);
                return svc ? <li key={s}><Link href={`/services/${s}/`} className="tag min-h-11 !px-4 font-semibold hover:bg-green">{svc.navTitle}</Link></li> : null;
              })}
            </ul>
          </div>
        </div>
      </section>
      <CtaBand title={content.caseStudies.closing.title} body={content.caseStudies.closing.body} primary={{ label: "Book a free consultation", href: "/contact/" }} secondary={{ label: "More success stories", href: "/case-studies/" }} />
    </>
  );
}
