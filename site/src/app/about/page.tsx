import type { Metadata } from "next";
import { Award, Globe2, GraduationCap, Layers, Lightbulb, TrendingUp } from "lucide-react";
import { content, SITE_URL, OG } from "@/lib/content";
import { CtaBand, PageHero } from "@/components/sections/blocks";
import { ContentNeeded, IconList, JsonLd, Tags } from "@/components/ui";

const { about, home } = content;
const pillarIcons = [Globe2, Layers, Lightbulb, TrendingUp];

export const metadata: Metadata = {
  title: "About Us and Leadership",
  description:
    "Duanamize Global Services combines technology with management excellence. Meet our leadership team, Dr. Selvan C and Kalpanadevi Sridharan.",
  alternates: { canonical: "/about/" },
  openGraph: { images: OG, url: "/about/" },
};

export default function AboutPage() {
  const ld = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    url: `${SITE_URL}/about/`,
    mainEntity: about.leaders.map((l) => ({
      "@type": "Person",
      name: l.name,
      jobTitle: l.role,
      worksFor: { "@type": "Organization", name: content.site.name },
    })),
  };
  return (
    <>
      <JsonLd data={ld} />
      <PageHero
        title={about.title}
        lead={about.lead}
        image={about.image}
        imageAlt="Bright open-plan office with city views"
        crumbs={[{ label: "Home", href: "/" }, { label: "About" }]}
      />

      <section aria-labelledby="story-title" className="section-y">
        <div className="container-site">
          <div className="max-w-3xl">
            <h2 id="story-title" className="text-h2">
              {about.storyTitle}
            </h2>
            <p className="text-lead mt-4">{about.story}</p>
          </div>
          <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {about.pillars.map((p, i) => {
              const Icon = pillarIcons[i % pillarIcons.length];
              return (
                <li key={p.title} className="card p-6">
                  <Icon aria-hidden className="h-7 w-7 text-navy" strokeWidth={1.75} />
                  <h3 className="mt-4 text-lg font-semibold">{p.title}</h3>
                  <p className="mt-2 text-[0.95rem]">{p.body}</p>
                </li>
              );
            })}
          </ul>
          <ContentNeeded text={about.timelineGap} />
        </div>
      </section>

      <section aria-labelledby="diff-title" className="section-y bg-surface-alt">
        <div className="container-site grid gap-12 md:grid-cols-[1fr_1.2fr]">
          <div>
            <p className="eyebrow mb-3">{about.differentTitle}</p>
            <h2 id="diff-title" className="text-h2">
              {about.differentSubtitle}
            </h2>
            {about.different.map((p) => (
              <p key={p.slice(0, 30)} className="mt-4">
                {p}
              </p>
            ))}
          </div>
          <div>
            <h3 className="text-h3">{about.advantageTitle}</h3>
            <dl className="mt-6 divide-y divide-line border-y border-line">
              {about.advantages.map((a) => (
                <div key={a.title} className="grid gap-1 py-4 sm:grid-cols-[13rem_1fr] sm:gap-6">
                  <dt className="font-semibold text-ink">{a.title}</dt>
                  <dd>{a.body}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <section aria-labelledby="team-title" className="section-y">
        <div className="container-site">
          <div className="max-w-3xl">
            <h2 id="team-title" className="text-h2">
              {about.teamTitle}
            </h2>
            <p className="text-lead mt-4">{about.teamIntro}</p>
          </div>
          <ul className="mt-10 grid gap-8 md:grid-cols-2">
            {about.leaders.map((l) => (
              <li key={l.name} className="card flex flex-col p-6 md:p-8">
                <div className="flex items-center gap-5">
                  {l.photo ? (
                    <img
                      src={l.photo}
                      alt={`Portrait of ${l.name}`}
                      width={108}
                      height={134}
                      loading="lazy"
                      className="h-24 w-24 flex-none rounded-full object-cover object-top ring-4 ring-blue-tint"
                    />
                  ) : (
                    <span
                      aria-hidden
                      className="flex h-24 w-24 flex-none items-center justify-center rounded-full bg-navy font-display text-2xl font-bold text-white ring-4 ring-blue-tint"
                    >
                      {l.name
                        .split(" ")
                        .map((w) => w[0])
                        .slice(0, 2)
                        .join("")}
                    </span>
                  )}
                  <div>
                    <h3 className="text-h3">{l.name}</h3>
                    <p className="font-semibold text-navy">{l.role}</p>
                  </div>
                </div>
                <Tags items={l.tags} className="mt-5" />
                <p className="mt-5">{l.bio}</p>
                <dl className="mt-6 grid grid-cols-2 gap-3">
                  {l.stats.map((s) => {
                    const m = s.match(/^([^\sA-Za-z]*[\d,.]+\+?%?|INR [\d.]+ Cr)\s(.*)$/);
                    return (
                      <div key={s} className="flex flex-col-reverse rounded-xl bg-surface-alt p-3">
                        <dt className="text-sm">{m ? m[2] : s}</dt>
                        <dd className="font-display text-xl font-bold text-navy">{m ? m[1] : ""}</dd>
                      </div>
                    );
                  })}
                </dl>
                <h4 className="eyebrow mb-3 mt-6 !text-ink">{l.listTitle}</h4>
                <IconList
                  items={l.list}
                  icon={/accomplish/i.test(l.listTitle) ? Award : GraduationCap}
                  tone={/accomplish/i.test(l.listTitle) ? "amber" : "blue"}
                  className="text-[0.95rem]"
                />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand
        title={home.closing.title}
        body={home.closing.body}
        primary={home.closing.primaryCta}
        secondary={{ label: "See our approach", href: "/approach/" }}
      />
    </>
  );
}
