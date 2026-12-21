"use client";

import { useState } from "react";
import type { CaseStudy } from "@/lib/content";
import { CaseCard } from "@/components/sections/cards";

export default function CaseFilter({
  items,
  serviceLines,
  industries,
}: {
  items: CaseStudy[];
  serviceLines: { slug: string; title: string }[];
  industries: string[];
}) {
  const [industry, setIndustry] = useState("all");
  const [line, setLine] = useState("all");
  const shown = items.filter(
    (i) => (industry === "all" || i.industry === industry) && (line === "all" || i.serviceLine === line),
  );

  const select =
    "mt-1.5 block min-h-12 w-full rounded-lg border border-line-strong bg-white px-3 text-base text-ink focus:border-action focus:outline-none focus:ring-2 focus:ring-action/30";
  return (
    <div>
      <form
        className="grid gap-4 sm:grid-cols-[1fr_1fr_auto] sm:items-end"
        onSubmit={(e) => e.preventDefault()}
        aria-label="Filter success stories"
      >
        <div>
          <label htmlFor="f-service" className="text-sm font-semibold text-ink">
            Service line
          </label>
          <select id="f-service" value={line} onChange={(e) => setLine(e.target.value)} className={select}>
            <option value="all">All service lines</option>
            {serviceLines.map((s) => (
              <option key={s.slug} value={s.slug}>
                {s.title}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="f-industry" className="text-sm font-semibold text-ink">
            Industry
          </label>
          <select id="f-industry" value={industry} onChange={(e) => setIndustry(e.target.value)} className={select}>
            <option value="all">All industries</option>
            {industries.map((i) => (
              <option key={i} value={i}>
                {i}
              </option>
            ))}
          </select>
        </div>
        <button
          type="button"
          onClick={() => {
            setIndustry("all");
            setLine("all");
          }}
          className="min-h-12 px-2 font-semibold text-action underline underline-offset-4 disabled:text-muted disabled:no-underline"
          disabled={industry === "all" && line === "all"}
        >
          Clear filters
        </button>
      </form>
      <p className="mt-6 text-sm text-muted" aria-live="polite">
        Showing {shown.length} of {items.length} success stories
      </p>
      {shown.length ? (
        <ul className="mt-4 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {shown.map((c) => (
            <li key={c.slug}>
              <CaseCard c={c} headingLevel="h2" />
            </li>
          ))}
        </ul>
      ) : (
        <p className="mt-6 rounded-xl bg-surface-alt p-6">
          No stories match these filters yet. Try another combination or clear the filters.
        </p>
      )}
    </div>
  );
}
