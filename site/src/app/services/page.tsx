import type { Metadata } from "next";
import { content, OG } from "@/lib/content";
import { CtaBand, PageHero } from "@/components/blocks";
import { ServiceCard } from "@/components/cards";
import { SectionHeader } from "@/components/ui";

const { services, home, engagement } = content;

export const metadata: Metadata = {
  title: "Consulting Services",
  description: "Five consulting practices: AI & Machine Learning, Data Engineering & Analytics, Industry 4.0, Lean Six Sigma and Technology Consulting.",
  alternates: { canonical: "/services/" },
  openGraph: { images: OG, url: "/services/" },
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow={home.servicesIntro.eyebrow}
        title={home.servicesIntro.title}
        lead="From AI to process optimization, we deliver comprehensive technology solutions that scale with your business and drive measurable results."
        crumbs={[{ label: "Home", href: "/" }, { label: "Services" }]}
      />
      <section aria-label="All services" className="section-y">
        <div className="container-site">
          <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((s) => <li key={s.slug}><ServiceCard s={s} headingLevel="h2" /></li>)}
          </ul>
        </div>
      </section>
      <section aria-labelledby="spec-title" className="section-y bg-surface-alt">
        <div className="container-site">
          <SectionHeader id="spec-title" title={engagement.specializedTitle} body="Typical monthly investment and duration for our specialised programmes." />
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
      <CtaBand title={home.closing.title} body={home.closing.body} primary={home.closing.primaryCta} secondary={{ label: "Compare engagement models", href: "/engagement-models/" }} />
    </>
  );
}
