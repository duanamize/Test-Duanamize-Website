import Link from "next/link";
import { ArrowRight, TrendingUp, Workflow } from "lucide-react";
import { hasValue, type CaseStudy, type Service } from "@/lib/content";
import { serviceIcon } from "@/components/ui/icons";
import { Tags } from "@/components/ui";

export function ServiceCard({ s, headingLevel = "h3" }: { s: Service; headingLevel?: "h2" | "h3" }) {
  const Icon = serviceIcon[s.slug];
  const H = headingLevel;
  return (
    <Link href={`/services/${s.slug}/`} className="card card-link group flex h-full flex-col p-6">
      <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-tint text-navy">
        <Icon aria-hidden className="h-6 w-6" strokeWidth={1.75} />
      </span>
      <H className="text-h3 mt-5">{s.navTitle}</H>
      <p className="mt-2 flex-1">{s.short}</p>
      <span className="mt-4 inline-flex items-center gap-1.5 font-semibold text-action">
        Explore <span className="sr-only">{s.navTitle}</span>
        <ArrowRight aria-hidden className="h-4 w-4 transition-transform group-hover:translate-x-1" />
      </span>
    </Link>
  );
}

/** Process and business results in separate labelled blocks (a block is left out when it has no rows):
 *  side by side when wide, stacked when narrow. `limit` caps process results only.
 *  headingLevel must sit one below the enclosing heading, so the outline never skips a level. */
export function ResultBlocks({
  c,
  limit,
  size = "sm",
  headingLevel = "h4",
}: {
  c: CaseStudy;
  limit?: number;
  size?: "sm" | "lg";
  headingLevel?: "h3" | "h4";
}) {
  const H = headingLevel;
  const proc = c.processResults.filter((r) => hasValue(r.label) && hasValue(r.value)).slice(0, limit);
  const biz = c.businessResults.filter((r) => hasValue(r.value));
  const isTarget = biz.some((r) => r.target);
  const block = (title: string, rows: CaseStudy["processResults"], Icon: typeof TrendingUp, tone: string) => (
    <div className={`rounded-xl ${tone} ${size === "lg" ? "p-6" : "p-4"}`}>
      <H
        className={`flex items-center gap-2 font-display font-semibold text-ink ${size === "lg" ? "text-base" : "text-sm"}`}
      >
        <Icon aria-hidden className="h-4 w-4 flex-none text-navy" />
        {title}
      </H>
      <dl className={`mt-3 ${size === "lg" ? "space-y-4" : "space-y-2.5"}`}>
        {rows.map((r) => (
          <div key={r.label}>
            <dt className={size === "lg" ? "text-sm text-muted" : "text-xs text-muted"}>{r.label}</dt>
            <dd className={`font-semibold text-ink ${size === "lg" ? "text-lg" : "text-sm"}`}>
              {r.target && (
                <span className="mr-1.5 inline-block rounded-full bg-white px-2 py-0.5 align-middle text-xs font-semibold uppercase tracking-wide text-navy ring-1 ring-line">
                  Target
                </span>
              )}
              {r.value}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
  return (
    <div className={`grid gap-3 ${size === "lg" ? "md:grid-cols-2 md:gap-6" : "@sm:grid-cols-2"}`}>
      {proc.length > 0 && block("Process results", proc, Workflow, "bg-blue-tint")}
      {biz.length > 0 &&
        block(isTarget ? "Business results: Target" : "Business results", biz, TrendingUp, "bg-green-tint")}
    </div>
  );
}

export function CaseCard({ c, headingLevel = "h3" }: { c: CaseStudy; headingLevel?: "h2" | "h3" }) {
  const H = headingLevel;
  const facts = [
    ...(c.roi ? [{ label: "ROI", value: c.roi }] : []),
    { label: "Result", value: c.result },
    { label: "Duration", value: c.duration },
  ]
    .filter((f) => hasValue(f.value))
    .slice(0, 2);
  return (
    <article className="card card-link relative flex h-full flex-col p-6 @container">
      <p className="eyebrow">{c.industry}</p>
      <H className="text-h3 mt-2">
        <Link
          href={`/case-studies/${c.slug}/`}
          className="after:absolute after:inset-0 after:rounded-[var(--radius-card)] focus-visible:outline-none"
        >
          {c.title}
        </Link>
      </H>
      {facts.length > 0 && (
        <dl className="mt-4 grid grid-cols-2 gap-3 border-y border-line py-4">
          {facts.map((f) => (
            <div key={f.label}>
              <dt className="text-xs uppercase tracking-wide text-muted">{f.label}</dt>
              <dd className="font-display text-lg font-bold leading-snug text-navy">{f.value}</dd>
            </div>
          ))}
        </dl>
      )}
      {hasValue(c.summaryChallenge) && (
        <p className="mt-4 text-sm">
          <span className="font-semibold text-ink">Challenge: </span>
          {c.summaryChallenge}
        </p>
      )}
      <div className="mt-4 flex-1">
        <ResultBlocks c={c} limit={2} headingLevel={H === "h2" ? "h3" : "h4"} />
      </div>
      <Tags items={c.technologies} className="mt-5" />
      <span className="relative mt-5 inline-flex items-center gap-1.5 font-semibold text-action" aria-hidden>
        Read the story <ArrowRight className="h-4 w-4" />
      </span>
    </article>
  );
}
