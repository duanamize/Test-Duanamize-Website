import type { Metadata } from "next";
import { content, OG } from "@/lib/content";
import { CtaBand, PageHero } from "@/components/sections/blocks";
import { ServiceCard } from "@/components/sections/cards";
import { SectionHeader } from "@/components/ui";

const { services, servicesHub: hub, caseStudies } = content;

export const metadata: Metadata = {
  title: "Services",
  description: "Three service lines: Process Excellence, AI Products and Transformation, and AI Ops and SRE.",
  alternates: { canonical: "/services/" },
  openGraph: { images: OG, url: "/services/" },
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow={hub.eyebrow}
        title={hub.title}
        lead={hub.lead}
        crumbs={[{ label: "Home", href: "/" }, { label: "Services" }]}
      />
      <section aria-label="All services" className="section-y">
        <div className="container-site">
          <ul className="grid gap-6 md:grid-cols-3">
            {services.map((s) => (
              <li key={s.slug}>
                <ServiceCard s={s} headingLevel="h2" />
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section aria-labelledby="spec-title" className="section-y bg-surface-alt">
        <div className="container-site">
          <SectionHeader id="spec-title" title={hub.programmesTitle} />
          <div className="mt-8 overflow-x-auto">
            <table className="w-full min-w-[30rem] border-collapse text-left">
              <caption className="sr-only">{hub.programmesTitle}</caption>
              <thead>
                <tr className="border-b-2 border-ink">
                  <th scope="col" className="py-3 pr-4 font-semibold text-ink">
                    Programme
                  </th>
                  <th scope="col" className="py-3 pr-4 font-semibold text-ink">
                    Scope
                  </th>
                  <th scope="col" className="py-3 text-right font-semibold text-ink">
                    Duration
                  </th>
                </tr>
              </thead>
              <tbody>
                {hub.programmes.map((r) => (
                  <tr key={r.name} className="border-b border-line">
                    <th scope="row" className="py-4 pr-4 font-semibold text-ink">
                      {r.name}
                    </th>
                    <td className="py-4 pr-4">{r.description}</td>
                    <td className="py-4 text-right">{r.duration}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
      <CtaBand
        title={caseStudies.closing.title}
        body={caseStudies.closing.body}
        primary={{ label: "Book a discovery conversation", href: "/contact/" }}
        secondary={{ label: "See how we engage", href: "/approach/" }}
      />
    </>
  );
}
