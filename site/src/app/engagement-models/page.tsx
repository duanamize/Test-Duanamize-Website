import type { Metadata } from "next";
import { CirclePlus, Handshake } from "lucide-react";
import { content, OG } from "@/lib/content";
import { CtaBand, PageHero } from "@/components/sections/blocks";
import { ButtonLink, IconList, Tags } from "@/components/ui";

const { engagement, caseStudies } = content;
const slugify = (s: string) =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

export const metadata: Metadata = {
  title: "Engagement Models",
  description:
    "Discovery sprint, Process Excellence programme, AI product build, AI Ops and SRE programme, embedded business excellence head, and capability programmes.",
  alternates: { canonical: "/engagement-models/" },
  openGraph: { images: OG, url: "/engagement-models/" },
};

export default function EngagementPage() {
  return (
    <>
      <PageHero
        eyebrow="How we engage"
        title={engagement.title}
        lead={engagement.lead}
        crumbs={[
          { label: "Home", href: "/" },
          { label: "Approach", href: "/approach/" },
          { label: "Engagement models" },
        ]}
      />

      <section aria-label="Engagement models" className="section-y">
        <div className="container-site">
          <ul className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {engagement.models.map((m) => (
              <li key={m.name} id={slugify(m.name)} className="card flex flex-col p-6 md:p-8">
                <h2 className="text-h3">{m.name}</h2>
                <p className="mt-1 font-semibold text-navy">{m.subtitle}</p>
                <p className="mt-4">{m.summary}</p>
                <h3 className="eyebrow mb-3 mt-6 !text-ink">What&apos;s included</h3>
                <IconList items={m.included} icon={CirclePlus} tone="teal" className="text-sm" />
                <h3 className="eyebrow mb-3 mt-6 !text-ink">Key benefits</h3>
                <Tags items={m.benefits} />
                <div className="mt-6 flex-1 rounded-xl bg-surface-alt p-4 text-sm">
                  <span className="font-semibold text-ink">Ideal for: </span>
                  {m.idealFor}
                </div>
                <ButtonLink
                  href="/contact/"
                  className="mt-6"
                  variant="secondary"
                  track="cta_engagement"
                  aria-label={`Talk to us about ${m.name}`}
                >
                  Talk to us
                </ButtonLink>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-label="Delivery partner" className="pb-16">
        <div className="container-site">
          <p className="flex max-w-3xl gap-3 rounded-xl border-l-4 border-navy bg-blue-tint p-5 text-lg font-medium text-ink">
            <Handshake aria-hidden className="mt-1 h-6 w-6 flex-none text-navy" />
            <span>{engagement.partnerNote}</span>
          </p>
        </div>
      </section>

      <CtaBand
        title={caseStudies.closing.title}
        body={caseStudies.closing.body}
        primary={{ label: "Book a discovery conversation", href: "/contact/" }}
        secondary={{ label: "See our approach", href: "/approach/" }}
      />
    </>
  );
}
