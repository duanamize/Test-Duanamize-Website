import Link from "next/link";
import { ArrowRight, TrendingUp } from "lucide-react";
import type { CaseStudy, Service } from "@/lib/content";
import { serviceIcon } from "./icons";
import { Tags } from "./ui";

export function ServiceCard({ s, headingLevel = "h3" }: { s: Service; headingLevel?: "h2" | "h3" }) {
  const Icon = serviceIcon[s.slug];
  const H = headingLevel;
  return (
    <Link href={`/services/${s.slug}/`} className="card card-link group flex h-full flex-col p-6">
      <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-tint text-navy"><Icon aria-hidden className="h-6 w-6" strokeWidth={1.75} /></span>
      <H className="text-h3 mt-5">{s.navTitle}</H>
      <p className="mt-2 flex-1">{s.short}</p>
      <p className="mt-4 text-sm font-semibold text-muted">{s.priceFrom}</p>
      <span className="mt-4 inline-flex items-center gap-1.5 font-semibold text-action">
        Explore <span className="sr-only">{s.navTitle}</span>
        <ArrowRight aria-hidden className="h-4 w-4 transition-transform group-hover:translate-x-1" />
      </span>
    </Link>
  );
}

export function CaseCard({ c, headingLevel = "h3" }: { c: CaseStudy; headingLevel?: "h2" | "h3" }) {
  const H = headingLevel;
  return (
    <article className="card card-link relative flex h-full flex-col p-6">
      <p className="eyebrow">{c.industry}</p>
      <H className="text-h3 mt-2">
        <Link href={`/case-studies/${c.slug}/`} className="after:absolute after:inset-0 after:rounded-[var(--radius-card)] focus-visible:outline-none">{c.title}</Link>
      </H>
      <dl className="mt-4 grid grid-cols-2 gap-3 border-y border-line py-4">
        <div><dt className="text-xs uppercase tracking-wide text-muted">ROI</dt><dd className="font-display text-2xl font-bold text-navy">{c.roi}</dd></div>
        <div><dt className="text-xs uppercase tracking-wide text-muted">Duration</dt><dd className="font-display text-2xl font-bold text-navy">{c.duration}</dd></div>
      </dl>
      <p className="mt-4 text-sm"><span className="font-semibold text-ink">Challenge: </span>{c.summaryChallenge}</p>
      <ul className="mt-4 flex-1 space-y-1.5 text-sm">
        {c.keyResults.slice(0, 3).map((r) => <li key={r} className="flex gap-2"><TrendingUp aria-hidden className="mt-0.5 h-4 w-4 flex-none text-[#1e7b34]" />{r}</li>)}
      </ul>
      <Tags items={c.technologies} className="mt-5" />
      <span className="relative mt-5 inline-flex items-center gap-1.5 font-semibold text-action" aria-hidden>
        Read the case study <ArrowRight className="h-4 w-4" />
      </span>
    </article>
  );
}
