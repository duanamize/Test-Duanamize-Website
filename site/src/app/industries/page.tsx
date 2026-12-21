import type { Metadata } from "next";
import { content, getCaseStudy, OG } from "@/lib/content";
import { CtaBand, PageHero } from "@/components/sections/blocks";
import { ArrowLink } from "@/components/ui";

const { industries, caseStudies } = content;

export const metadata: Metadata = {
  title: "Industries We Serve",
  description:
    "Healthcare providers, healthcare RCM and insurance, medical technology, banking and fintech, manufacturing, data centres and IT services, logistics, and property technology.",
  alternates: { canonical: "/industries/" },
  openGraph: { images: OG, url: "/industries/" },
};

export default function IndustriesPage() {
  return (
    <>
      <PageHero
        eyebrow="Industries"
        title={industries.title}
        lead={industries.lead}
        crumbs={[{ label: "Home", href: "/" }, { label: "Industries" }]}
      />
      <section aria-label="Industries" className="section-y">
        <div className="container-site">
          <ul className="grid gap-6 md:grid-cols-2">
            {industries.items.map((ind) => {
              const stories = ind.caseStudies.map((s) => getCaseStudy(s)).filter((c) => c !== undefined);
              return (
                <li key={ind.slug} id={ind.slug} className="card flex flex-col p-6 md:p-8">
                  <h2 className="text-h3">{ind.name}</h2>
                  <p className="mt-3 flex-1">{ind.body}</p>
                  {stories.length > 0 && (
                    <div className="mt-6 rounded-xl bg-surface-alt p-4">
                      <h3 className="eyebrow mb-2 !text-ink">
                        {stories.length > 1 ? "Success stories" : "Success story"}
                      </h3>
                      {stories.map((c) => (
                        <p key={c.slug}>
                          <ArrowLink href={`/case-studies/${c.slug}/`}>{c.title}</ArrowLink>
                        </p>
                      ))}
                    </div>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      </section>
      <CtaBand
        title={caseStudies.closing.title}
        body={caseStudies.closing.body}
        primary={{ label: "Book a discovery conversation", href: "/contact/" }}
        secondary={{ label: "All success stories", href: "/case-studies/" }}
      />
    </>
  );
}
