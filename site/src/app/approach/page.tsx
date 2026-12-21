import type { Metadata } from "next";
import { ChevronRight, FileText } from "lucide-react";
import { content, OG } from "@/lib/content";
import { CtaBand, PageHero } from "@/components/sections/blocks";
import { ButtonLink, IconList, SectionHeader } from "@/components/ui";

const { approach, caseStudies } = content;

export const metadata: Metadata = {
  title: "Our Approach",
  description: "Diagnose, Prove, Build and Sustain: how Duanamize runs every engagement, and the methods we use.",
  alternates: { canonical: "/approach/" },
  openGraph: { images: OG, url: "/approach/" },
};

export default function ApproachPage() {
  return (
    <>
      <PageHero
        eyebrow="Our process"
        title={approach.title}
        lead={approach.lead}
        crumbs={[{ label: "Home", href: "/" }, { label: "Approach" }]}
      >
        <ButtonLink href={approach.backbone.cta.href} variant="secondary">
          {approach.backbone.cta.label}
        </ButtonLink>
      </PageHero>

      <section aria-labelledby="phases-title" className="section-y">
        <div className="container-site">
          <h2 id="phases-title" className="sr-only">
            The four phases
          </h2>
          <ol className="relative space-y-10 lg:space-y-0">
            {approach.phases.map((p, i) => (
              <li key={p.step} className="grid gap-6 lg:grid-cols-[14rem_1fr] lg:gap-10 lg:pb-14">
                <div className="flex items-start gap-4 lg:block">
                  <span className="flex h-14 w-14 flex-none items-center justify-center rounded-full bg-navy font-display text-xl font-bold text-white">
                    {p.step}
                  </span>
                  <div className="lg:mt-4">
                    <p className="eyebrow">Step {p.step}</p>
                    <p className="font-semibold text-ink">{p.duration}</p>
                  </div>
                </div>
                <div className={`card p-6 md:p-8 ${i < approach.phases.length - 1 ? "" : ""}`}>
                  <h3 className="text-h3">{p.title}</h3>
                  <p className="mt-2">{p.description}</p>
                  <div className="mt-6 grid gap-6 md:grid-cols-[1fr_1fr]">
                    <div>
                      <h4 className="eyebrow mb-3 !text-ink">Deliverables</h4>
                      <IconList items={p.deliverables} icon={FileText} tone="blue" />
                    </div>
                    <div className="rounded-xl bg-green-tint p-5">
                      <h4 className="eyebrow mb-2 !text-ink">Key outcome</h4>
                      <p className="font-medium text-ink">{p.outcome}</p>
                    </div>
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section aria-labelledby="meth-title" className="section-y bg-surface-alt">
        <div className="container-site">
          <SectionHeader id="meth-title" title={approach.methodologiesTitle} />
          <ul className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {approach.methodologies.map((m) => (
              <li key={m.title} className="card p-6">
                <h3 className="text-h3">{m.title}</h3>
                <p className="mt-2">{m.body}</p>
                <IconList items={m.points} icon={ChevronRight} tone="navy" className="mt-5 text-sm" />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="backbone-title" className="section-y">
        <div className="container-site grid items-center gap-8 lg:grid-cols-[1fr_1.4fr]">
          <h2 id="backbone-title" className="text-h2">
            {approach.backbone.title}
          </h2>
          <div>
            <p className="text-lead">{approach.backbone.body}</p>
            <ButtonLink href={approach.backbone.cta.href} className="mt-6">
              {approach.backbone.cta.label}
            </ButtonLink>
          </div>
        </div>
      </section>

      <CtaBand
        title={caseStudies.closing.title}
        body={caseStudies.closing.body}
        primary={{ label: "Book a discovery conversation", href: "/contact/" }}
        secondary={{ label: "See engagement models", href: "/engagement-models/" }}
      />
    </>
  );
}
