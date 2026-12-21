import {
  ArrowRight,
  Cpu,
  Database,
  FileText,
  Gem,
  Globe2,
  Hammer,
  Lightbulb,
  Network,
  Rocket,
  Search,
  Sparkles,
  ThumbsUp,
  TrendingDown,
  Trophy,
  TriangleAlert,
  Users,
  Workflow,
  type LucideIcon,
} from "lucide-react";
import { hasValue, serviceLineName, type CaseStudy } from "@/lib/content";
import { ResultBlocks } from "@/components/sections/cards";
import { IconList, Tags, toneText, type Tone } from "@/components/ui";

/* Tab panels of a case-study page (app/case-studies/[slug]/page.tsx). */

const CHALLENGE_STYLE: Record<string, { tone: Tone; icon: LucideIcon; bar: string; tint: string }> = {
  "Business Impact": { tone: "red", icon: TrendingDown, bar: "border-t-tone-red-solid", tint: "bg-tone-red-tint" },
  "Technical Challenges": { tone: "orange", icon: Cpu, bar: "border-t-tone-orange-solid", tint: "bg-tone-orange-tint" },
  "Organizational Challenges": { tone: "blue", icon: Users, bar: "border-t-tone-blue", tint: "bg-blue-tint" },
  "Market Pressures": { tone: "purple", icon: Globe2, bar: "border-t-tone-purple-solid", tint: "bg-tone-purple-tint" },
};
const SOLUTION_STYLE: Record<string, { tone: Tone; icon: LucideIcon }> = {
  "Key Innovations": { tone: "amber", icon: Lightbulb },
  "Technology Stack": { tone: "blue", icon: Cpu },
  "Competitive Differentiators": { tone: "purple", icon: Trophy },
};
const FRAMEWORK = [
  { bg: "bg-blue-tint", ring: "ring-tone-blue-ring", tone: "blue" as Tone, icon: Users },
  { bg: "bg-green-tint", ring: "ring-tone-green-ring", tone: "green" as Tone, icon: Workflow },
  { bg: "bg-tone-amber-tint", ring: "ring-tone-amber-ring", tone: "amber" as Tone, icon: Rocket },
  { bg: "bg-tone-purple-tint", ring: "ring-tone-purple-ring", tone: "purple" as Tone, icon: Network },
];
const ENGAGEMENT_STYLE: Record<string, { tone: Tone; icon: LucideIcon }> = {
  "Research Methods": { tone: "teal", icon: Search },
  "Data Sources": { tone: "blue", icon: Database },
  "Key Stakeholders": { tone: "purple", icon: Users },
};

function GroupTitle({ icon: Icon, tone, children }: { icon: LucideIcon; tone: Tone; children: React.ReactNode }) {
  return (
    <h4 className="mb-3 flex items-center gap-2 font-display text-base font-semibold text-ink">
      <Icon aria-hidden className={`h-5 w-5 ${toneText[tone]}`} strokeWidth={2} />
      {children}
    </h4>
  );
}

export function OverviewPanel({ c }: { c: CaseStudy }) {
  const details = [
    { label: "Industry", value: c.industry },
    { label: "Region", value: c.region },
    { label: "Service line", value: serviceLineName(c.serviceLine) },
    { label: "Delivered via", value: c.deliveredVia },
    { label: "Engagement", value: c.engagement },
    { label: "Duanamize team", value: c.team },
  ].filter((f) => hasValue(f.value));
  return (
    <div className="grid gap-8 lg:grid-cols-[1.4fr_1fr]">
      <div>
        <h3 className="text-h3">Executive summary</h3>
        <p className="mt-3">{c.executiveSummary}</p>
        {c.keyTechnologies && (
          <>
            <h4 className="eyebrow mb-3 mt-8 !text-ink">Key technologies</h4>
            <Tags items={c.keyTechnologies} />
          </>
        )}
        {c.verticals && (
          <>
            <h4 className="eyebrow mb-2 mt-8 !text-ink">Vertical applications</h4>
            <p className="mb-3 text-sm">{c.verticalsIntro}</p>
            <Tags items={c.verticals} />
          </>
        )}
      </div>
      <div className="rounded-xl bg-surface-alt p-6">
        <h3 className="eyebrow mb-4 !text-ink">Engagement details</h3>
        <dl className="space-y-3">
          {details.map((f) => (
            <div key={f.label}>
              <dt className="text-sm text-muted">{f.label}</dt>
              <dd className="font-semibold text-ink">{f.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
}

export function ChallengePanel({ c }: { c: CaseStudy }) {
  return (
    <div>
      {hasValue(c.challenge.title) && <h3 className="text-h3">{c.challenge.title}</h3>}
      {hasValue(c.challenge.body) && <p className="mt-3 max-w-3xl">{c.challenge.body}</p>}
      <div className="mt-8 grid gap-5 md:grid-cols-2">
        {(c.challenge.groups ?? []).map((g) => {
          const st = CHALLENGE_STYLE[g.title] ?? {
            tone: "navy" as Tone,
            icon: TriangleAlert,
            bar: "border-t-navy",
            tint: "bg-surface-alt",
          };
          return (
            <div key={g.title} className={`rounded-[var(--radius-card)] border-t-4 ${st.bar} ${st.tint} p-5 md:p-6`}>
              <GroupTitle icon={st.icon} tone={st.tone}>
                {g.title}
              </GroupTitle>
              <IconList items={g.items} dot tone={st.tone} className="text-[0.95rem]" />
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function SolutionPanel({ c }: { c: CaseStudy }) {
  return (
    <div>
      <h3 className="text-h3">{c.solution.title}</h3>
      {hasValue(c.solution.body) && <p className="mt-3 max-w-3xl">{c.solution.body}</p>}
      {c.solution.methodology && (
        <p className="mt-4 max-w-3xl rounded-xl border-l-4 border-navy bg-blue-tint p-4">
          <span className="font-semibold text-ink">Methodology: </span>
          {c.solution.methodology}
        </p>
      )}
      {c.programmeNote && <p className="mt-4 max-w-3xl font-medium text-ink">{c.programmeNote}</p>}
      <div className="mt-8 grid gap-8 md:grid-cols-3">
        {(c.solution.groups ?? []).map((g) => {
          const st = SOLUTION_STYLE[g.title] ?? { tone: "navy" as Tone, icon: ArrowRight };
          return (
            <div key={g.title}>
              <GroupTitle icon={st.icon} tone={st.tone}>
                {g.title}
              </GroupTitle>
              {g.title === "Technology Stack" ? (
                <Tags items={g.items} />
              ) : (
                <IconList
                  items={g.items}
                  icon={g.title === "Key Innovations" ? Sparkles : Trophy}
                  tone={st.tone}
                  className="text-[0.95rem]"
                />
              )}
            </div>
          );
        })}
      </div>
      {c.solution.framework && <h4 className="text-h3 mt-12">Transformation framework</h4>}
      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        {(c.solution.framework ?? []).map((f, i) => {
          const st = FRAMEWORK[i % FRAMEWORK.length];
          const Icon = st.icon;
          return (
            <div key={f.title} className={`rounded-[var(--radius-card)] ${st.bg} p-5 ring-1 ${st.ring} md:p-6`}>
              <div className="flex items-center gap-3">
                <span
                  className={`flex h-10 w-10 flex-none items-center justify-center rounded-xl bg-white ${toneText[st.tone]}`}
                >
                  <Icon aria-hidden className="h-5 w-5" />
                </span>
                <h5 className="font-display font-semibold text-ink">{f.title}</h5>
              </div>
              <IconList items={f.items} icon={ArrowRight} tone={st.tone} className="mt-4 text-[0.95rem]" />
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function ProcessPanel({ c }: { c: CaseStudy }) {
  if (!c.process) return null;
  return (
    <div>
      <h3 className="text-h3">Implementation methodology</h3>
      <ol className="mt-6 space-y-6">
        {c.process.phases.map((p, i) => (
          <li key={p.title} className="card grid gap-6 p-6 md:grid-cols-[12rem_1fr_1fr]">
            <div>
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-navy font-bold text-white">
                {i + 1}
              </span>
              <h4 className="mt-3 font-display font-semibold text-ink">{p.title}</h4>
              <p className="text-sm text-muted">{p.duration}</p>
            </div>
            <div>
              <GroupTitle icon={Hammer} tone="navy">
                Key activities
              </GroupTitle>
              <IconList items={p.activities} dot tone="navy" className="text-[0.95rem]" />
            </div>
            <div>
              <GroupTitle icon={FileText} tone="blue">
                Deliverables
              </GroupTitle>
              <IconList items={p.deliverables} icon={FileText} tone="blue" className="text-[0.95rem]" />
            </div>
          </li>
        ))}
      </ol>
      {c.process.engagement && <h3 className="text-h3 mt-12">Data collection and stakeholder engagement</h3>}
      <div className="mt-6 grid gap-8 md:grid-cols-3">
        {(c.process.engagement ?? []).map((g) => {
          const st = ENGAGEMENT_STYLE[g.title] ?? { tone: "navy" as Tone, icon: ArrowRight };
          return (
            <div key={g.title}>
              <GroupTitle icon={st.icon} tone={st.tone}>
                {g.title}
              </GroupTitle>
              <IconList items={g.items} dot tone={st.tone} className="text-[0.95rem]" />
            </div>
          );
        })}
      </div>
      {c.process.challenges && <h3 className="text-h3 mt-12">Implementation challenges and solutions</h3>}
      <ul className="mt-6 space-y-4">
        {(c.process.challenges ?? []).map((p) => (
          <li
            key={p.challenge}
            className="grid gap-3 rounded-[var(--radius-card)] border border-line bg-white p-5 md:grid-cols-[1fr_auto_1fr] md:items-center md:gap-5"
          >
            <p className="flex gap-3">
              <TriangleAlert aria-hidden className="mt-0.5 h-5 w-5 flex-none text-tone-red" />
              <span>
                <span className="sr-only">Challenge: </span>
                {p.challenge}
              </span>
            </p>
            <ArrowRight aria-hidden className="hidden h-5 w-5 text-muted md:block" />
            <p className="flex gap-3">
              <Lightbulb aria-hidden className="mt-0.5 h-5 w-5 flex-none text-success" />
              <span>
                <span className="sr-only">How we solved it: </span>
                {p.solution}
              </span>
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function ResultsPanel({ c }: { c: CaseStudy }) {
  return (
    <div>
      <h3 className="text-h3">Results</h3>
      <p className="mt-2 max-w-3xl text-muted">
        Process results and business results are kept apart. Each one answers the challenge, in the same measure.
      </p>
      <div className="mt-6">
        <ResultBlocks c={c} size="lg" />
      </div>
      {(c.qualitative || c.longTerm) && (
        <div className="mt-10 grid gap-8 md:grid-cols-2">
          {c.qualitative && (
            <div className="rounded-[var(--radius-card)] bg-tone-purple-tint p-6">
              <GroupTitle icon={Sparkles} tone="purple">
                Qualitative impact
              </GroupTitle>
              <IconList items={c.qualitative} icon={Sparkles} tone="purple" className="text-[0.95rem]" />
            </div>
          )}
          {c.longTerm && (
            <div className="rounded-[var(--radius-card)] bg-tone-teal-tint p-6">
              <GroupTitle icon={Gem} tone="teal">
                Long-term business value
              </GroupTitle>
              <IconList items={c.longTerm} icon={Gem} tone="teal" className="text-[0.95rem]" />
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export function InsightsPanel({ c }: { c: CaseStudy }) {
  if (!c.insights) return null;
  return (
    <div>
      <div className="max-w-3xl">
        <p className="eyebrow">Lessons from this engagement</p>
        <h3 className="text-h3 mt-2">What we learned from this engagement</h3>
      </div>
      <div className="mt-8 grid gap-5 lg:grid-cols-3">
        <div className="rounded-[var(--radius-card)] border-t-4 border-t-success bg-green-tint p-6">
          <GroupTitle icon={ThumbsUp} tone="green">
            What worked well
          </GroupTitle>
          <IconList items={c.insights.worked} icon={ThumbsUp} tone="green" className="text-[0.95rem]" />
        </div>
        <div className="rounded-[var(--radius-card)] border-t-4 border-t-tone-amber-solid bg-tone-amber-tint p-6">
          <GroupTitle icon={TriangleAlert} tone="amber">
            Key challenges
          </GroupTitle>
          <IconList items={c.insights.challenges} icon={TriangleAlert} tone="amber" className="text-[0.95rem]" />
        </div>
        <div className="rounded-[var(--radius-card)] border-t-4 border-t-tone-blue bg-blue-tint p-6">
          <GroupTitle icon={Lightbulb} tone="blue">
            Recommendations
          </GroupTitle>
          <IconList items={c.insights.recommendations} icon={Lightbulb} tone="blue" className="text-[0.95rem]" />
        </div>
      </div>
      <h3 className="text-h3 mt-12">Strategic insights for leadership</h3>
      <ol className="mt-6 grid gap-5 md:grid-cols-2">
        {c.insights.leadership.map((p, i) => (
          <li
            key={p.slice(0, 40)}
            className="relative rounded-[var(--radius-card)] border-l-4 border-navy bg-white p-6 pl-[4.75rem] shadow-[var(--shadow-card)]"
          >
            <span
              aria-hidden
              className="absolute left-5 top-5 font-display text-3xl font-bold leading-none text-brand-blue"
            >
              {String(i + 1).padStart(2, "0")}
            </span>
            <p className="text-[1.02rem] leading-relaxed text-ink">{p}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}
