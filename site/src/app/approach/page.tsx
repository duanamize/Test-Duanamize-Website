import type { Metadata } from "next";
import { ChevronRight, FileText } from "lucide-react";
import { badgeIcon } from "@/components/badgeIcon";
import { content, OG } from "@/lib/content";
import { CtaBand, PageHero } from "@/components/blocks";
import { IconList, SectionHeader } from "@/components/ui";

const { approach, home } = content;

export const metadata: Metadata = {
  title: "Our Approach",
  description: "Discovery & Analysis, Solution Design, Development & Implementation, and Optimization & Transfer: how Duanamize runs every engagement.",
  alternates: { canonical: "/approach/" },
  openGraph: { images: OG, url: "/approach/" },
};

export default function ApproachPage() {
  return (
    <>
      <PageHero eyebrow="Our process" title={approach.title} lead={approach.lead} crumbs={[{ label: "Home", href: "/" }, { label: "Approach" }]}>
        <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm font-medium text-ink">
          {approach.badges.map((b) => { const I = badgeIcon(b); return <li key={b} className="flex items-center gap-1.5"><I aria-hidden className="h-4 w-4 text-navy" />{b}</li>; })}
        </ul>
      </PageHero>

      <section aria-labelledby="phases-title" className="section-y">
        <div className="container-site">
          <h2 id="phases-title" className="sr-only">The four phases</h2>
          <ol className="relative space-y-10 lg:space-y-0">
            {approach.phases.map((p, i) => (
              <li key={p.step} className="grid gap-6 lg:grid-cols-[14rem_1fr] lg:gap-10 lg:pb-14">
                <div className="flex items-start gap-4 lg:block">
                  <span className="flex h-14 w-14 flex-none items-center justify-center rounded-full bg-navy font-display text-xl font-bold text-white">{p.step}</span>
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
          <ul className="mt-10 grid gap-6 md:grid-cols-3">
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
          <h2 id="backbone-title" className="text-h2">{approach.backbone.title}</h2>
          <div>
            <p className="text-lead">{approach.backbone.body}</p>
            {"points" in approach.backbone && Array.isArray(approach.backbone.points) && (
              <ul className="mt-4 list-disc space-y-1 pl-5">{approach.backbone.points.map((p: string) => <li key={p}>{p}</li>)}</ul>
            )}
          </div>
        </div>
      </section>

      <CtaBand title={home.closing.title} body={home.closing.body} primary={home.closing.primaryCta} secondary={home.closing.secondaryCta} />
    </>
  );
}
