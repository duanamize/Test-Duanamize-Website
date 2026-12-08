import type { Metadata } from "next";
import Link from "next/link";
import { content, getCaseStudy, OG } from "@/lib/content";
import { CtaBand, PageHero } from "@/components/blocks";
import { Target } from "lucide-react";
import { ArrowLink, ContentNeeded, IconList } from "@/components/ui";

const { industries, home } = content;

export const metadata: Metadata = {
  title: "Industries We Serve",
  description: "How Duanamize applies AI, data, Industry 4.0 and Lean Six Sigma in healthcare, health insurance, financial services, logistics and manufacturing.",
  alternates: { canonical: "/industries/" },
  openGraph: { images: OG, url: "/industries/" },
};

export default function IndustriesPage() {
  return (
    <>
      <PageHero eyebrow="Industries" title={industries.title} lead={industries.lead} crumbs={[{ label: "Home", href: "/" }, { label: "Industries" }]} />
      <section aria-label="Industries" className="section-y">
        <div className="container-site">
          <ContentNeeded text={industries.gapNote} />
          <ul className="grid gap-6 md:grid-cols-2">
            {industries.items.map((ind) => (
              <li key={ind.slug} id={ind.slug} className="card flex flex-col p-6 md:p-8">
                <h2 className="text-h3">{ind.name}</h2>
                {ind.applications.length > 0 && (
                  <div className="mt-5 space-y-6">
                    {ind.applications.map((a) => (
                      <div key={a.service}>
                        <h3 className="eyebrow mb-3 !text-ink">With <Link href={`/services/${a.service}/`} className="text-action underline underline-offset-4">{a.serviceTitle}</Link></h3>
                        <IconList items={a.useCases} icon={Target} tone="blue" className="text-[0.95rem]" />
                        {a.results && <p className="mt-3 text-sm"><span className="font-semibold text-ink">Typical outcomes: </span>{a.results}</p>}
                      </div>
                    ))}
                  </div>
                )}
                {ind.caseStudies.length > 0 && (
                  <div className="mt-6 flex-1 rounded-xl bg-surface-alt p-4">
                    <h3 className="eyebrow mb-2 !text-ink">{ind.caseStudies.length > 1 ? "Success stories" : "Success story"}</h3>
                    {ind.caseStudies.map((s) => {
                      const c = getCaseStudy(s);
                      return c ? (
                        <p key={s}><ArrowLink href={`/case-studies/${s}/`}>{c.title}{/%$/.test(c.roi) ? `: ${c.roi} ROI` : ""}</ArrowLink></p>
                      ) : null;
                    })}
                  </div>
                )}
              </li>
            ))}
          </ul>
        </div>
      </section>
      <CtaBand title={home.closing.title} body={home.closing.body} primary={home.closing.primaryCta} secondary={home.closing.secondaryCta} />
    </>
  );
}
