import type { Metadata } from "next";
import { content, OG } from "@/lib/content";
import { CtaBand, PageHero, StatBand } from "@/components/sections/blocks";
import CaseFilter from "@/features/case-studies/CaseFilter";

const { caseStudies } = content;

export const metadata: Metadata = {
  title: "Success Stories",
  description:
    "Success stories in Process Excellence, AI Products and Transformation, and AI Ops and SRE, across healthcare, insurance, banking, manufacturing and IT services.",
  alternates: { canonical: "/case-studies/" },
  openGraph: { images: OG, url: "/case-studies/" },
};

export default function CaseStudiesPage() {
  return (
    <>
      <PageHero
        eyebrow="Success stories"
        title={caseStudies.title}
        lead={caseStudies.lead}
        image={caseStudies.image}
        imageAlt="Modern office overlooking a city skyline at dusk"
        crumbs={[{ label: "Home", href: "/" }, { label: "Success stories" }]}
      />
      <section aria-label="Results at a glance" className="border-b border-line">
        <div className="container-site py-12">
          <StatBand stats={caseStudies.stats} note={caseStudies.statsNote} />
        </div>
      </section>
      <section aria-labelledby="list-title" className="section-y">
        <div className="container-site">
          <h2 id="list-title" className="text-h2">
            {caseStudies.listTitle}
          </h2>
          <p className="text-lead mt-3 max-w-3xl">{caseStudies.listIntro}</p>
          <div className="mt-10">
            <CaseFilter
              items={caseStudies.items}
              serviceLines={caseStudies.serviceLines}
              industries={caseStudies.industries}
            />
          </div>
        </div>
      </section>
      <CtaBand
        title={caseStudies.closing.title}
        body={caseStudies.closing.body}
        primary={{ label: "Book a discovery conversation", href: "/contact/" }}
      />
    </>
  );
}
