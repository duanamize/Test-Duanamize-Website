import type { Metadata } from "next";
import { CirclePlus, ShieldCheck } from "lucide-react";
import { content, OG } from "@/lib/content";
import { CtaBand, PageHero } from "@/components/blocks";
import { ButtonLink, IconList, SectionHeader, Tags } from "@/components/ui";

const { engagement, home } = content;
const slugify = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

export const metadata: Metadata = {
  title: "Engagement Models and Pricing",
  description: "Floating Team, Dedicated Team (Build-Operate-Transfer) and Technology Consulting engagement models, with transparent monthly pricing and a 3X ROI guarantee.",
  alternates: { canonical: "/engagement-models/" },
  openGraph: { images: OG, url: "/engagement-models/" },
};

export default function EngagementPage() {
  return (
    <>
      <PageHero eyebrow="Transparent pricing" title={engagement.title} lead={engagement.lead} crumbs={[{ label: "Home", href: "/" }, { label: "Engagement models" }]} />

      <section aria-label="Engagement models" className="section-y">
        <div className="container-site">
          <ul className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {engagement.models.map((m, i) => (
              <li key={m.name} id={slugify(m.name)} className={`card flex flex-col p-6 md:p-8 ${i === 1 ? "ring-2 ring-action" : ""}`}>
                <h2 className="text-h3">{m.name}</h2>
                <p className="mt-1 font-semibold text-navy">{m.subtitle}</p>
                <p className="mt-5 font-display text-3xl font-bold text-ink">{m.price}</p>
                <p className="text-sm text-muted">{m.priceUnit}</p>
                <p className="mt-4">{m.summary}</p>
                <h3 className="eyebrow mb-3 mt-6 !text-ink">What&apos;s included</h3>
                <IconList items={m.included} icon={CirclePlus} tone="teal" className="text-sm" />
                <h3 className="eyebrow mb-3 mt-6 !text-ink">Key benefits</h3>
                <Tags items={m.benefits} />
                <div className="mt-6 flex-1 rounded-xl bg-surface-alt p-4 text-sm"><span className="font-semibold text-ink">Ideal for: </span>{m.idealFor}</div>
                <ButtonLink href="/contact/" className="mt-6" variant={i === 1 ? "primary" : "secondary"} track="cta_engagement">Get started</ButtonLink>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="spec-title" className="section-y bg-surface-alt">
        <div className="container-site">
          <SectionHeader id="spec-title" title={engagement.specializedTitle} />
          <div className="mt-8 overflow-x-auto">
            <table className="w-full min-w-[36rem] border-collapse text-left">
              <caption className="sr-only">{engagement.specializedTitle}</caption>
              <thead>
                <tr className="border-b-2 border-ink">
                  <th scope="col" className="py-3 pr-4 font-semibold text-ink">Programme</th>
                  <th scope="col" className="py-3 pr-4 font-semibold text-ink">Scope</th>
                  <th scope="col" className="py-3 pr-4 text-right font-semibold text-ink">Investment</th>
                  <th scope="col" className="py-3 text-right font-semibold text-ink">Duration</th>
                </tr>
              </thead>
              <tbody>
                {engagement.specialized.map((r) => (
                  <tr key={r.name} className="border-b border-line">
                    <th scope="row" className="py-4 pr-4 font-semibold text-ink">{r.name}</th>
                    <td className="py-4 pr-4">{r.description}</td>
                    <td className="py-4 pr-4 text-right tabular-nums">{r.price}</td>
                    <td className="py-4 text-right tabular-nums">{r.duration}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section aria-labelledby="roi-title" className="section-y">
        <div className="container-site">
          <div className="grid items-center gap-8 rounded-[var(--radius-card)] bg-green-tint p-8 md:grid-cols-[auto_1fr_auto] md:p-12">
            <ShieldCheck aria-hidden className="h-14 w-14 text-navy" strokeWidth={1.5} />
            <div>
              <h2 id="roi-title" className="text-h2">{engagement.guarantee.title}</h2>
              <p className="text-lead mt-3 max-w-2xl">{engagement.guarantee.body}</p>
            </div>
            <div className="flex flex-wrap gap-3 md:flex-col">
              <ButtonLink href={engagement.guarantee.primaryCta.href} track="cta_roi">{engagement.guarantee.primaryCta.label}</ButtonLink>
              <ButtonLink href={engagement.guarantee.secondaryCta.href} variant="secondary">{engagement.guarantee.secondaryCta.label}</ButtonLink>
            </div>
          </div>
        </div>
      </section>

      <CtaBand title={home.closing.title} body={home.closing.body} primary={home.closing.primaryCta} secondary={home.closing.secondaryCta} />
    </>
  );
}
