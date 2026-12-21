"use client";

import { useEffect, useId, useRef, useState, useSyncExternalStore, type KeyboardEvent } from "react";
import { FileText, Pause, Play, Target } from "lucide-react";

type Phase = {
  step: number;
  title: string;
  duration: string;
  description: string;
  deliverables: string[];
  outcome: string;
};

const STEP_MS = 5500;
const RM = "(prefers-reduced-motion: reduce)";
const subscribeRM = (cb: () => void) => {
  const mq = window.matchMedia(RM);
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
};

/**
 * Four-phase process as an auto-advancing stepper (tabs pattern).
 * Advances only while on screen, pauses on hover or focus, has a visible pause button,
 * and never autoplays with reduced motion.
 */
export default function ProcessStepper({ phases }: { phases: Phase[] }) {
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [held, setHeld] = useState(false); // hover or keyboard focus inside
  const [visible, setVisible] = useState(false);
  // Server render assumes reduced motion (no autoplay); the client reads the real setting
  const reduce = useSyncExternalStore(
    subscribeRM,
    () => window.matchMedia(RM).matches,
    () => true,
  );
  const base = useId();
  const root = useRef<HTMLDivElement>(null);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.35 });
    if (root.current) io.observe(root.current);
    return () => io.disconnect();
  }, []);

  const running = playing && !held && visible && !reduce;
  const next = () => setActive((a) => (a + 1) % phases.length);

  const select = (i: number) => {
    setActive(i);
    setPlaying(false);
  };
  const onKey = (e: KeyboardEvent, i: number) => {
    const last = phases.length - 1;
    const n =
      e.key === "ArrowRight"
        ? i === last
          ? 0
          : i + 1
        : e.key === "ArrowLeft"
          ? i === 0
            ? last
            : i - 1
          : e.key === "Home"
            ? 0
            : e.key === "End"
              ? last
              : -1;
    if (n < 0) return;
    e.preventDefault();
    select(n);
    tabs.current[n]?.focus();
  };

  const p = phases[active];
  return (
    <div
      ref={root}
      className="ps mt-10"
      onMouseEnter={() => setHeld(true)}
      onMouseLeave={() => setHeld(false)}
      onFocus={() => setHeld(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node)) setHeld(false);
      }}
    >
      <div className="relative">
        {/* Track behind the steps; fills up to the active step */}
        <div aria-hidden className="absolute left-[12.5%] right-[12.5%] top-6 hidden h-0.5 bg-line lg:block">
          <div
            className="h-full bg-navy transition-[width] duration-500 ease-out"
            style={{ width: `${(active / (phases.length - 1)) * 100}%` }}
          />
        </div>
        <div role="tablist" aria-label="Our four phases" className="relative grid grid-cols-2 gap-3 lg:grid-cols-4">
          {phases.map((ph, i) => {
            const sel = i === active;
            const done = i < active;
            return (
              <button
                key={ph.step}
                ref={(el) => {
                  tabs.current[i] = el;
                }}
                role="tab"
                type="button"
                id={`${base}-t${i}`}
                aria-selected={sel}
                aria-controls={`${base}-p`}
                tabIndex={sel ? 0 : -1}
                onClick={() => select(i)}
                onKeyDown={(e) => onKey(e, i)}
                className={`group flex flex-col items-start rounded-[var(--radius-card)] p-4 text-left transition-[background-color,box-shadow] duration-300 lg:items-center lg:bg-transparent lg:text-center ${sel ? "bg-blue-tint lg:shadow-none" : "bg-surface-alt hover:bg-blue-tint"}`}
              >
                <span
                  className={`relative z-10 flex h-12 w-12 items-center justify-center rounded-full font-display text-lg font-bold transition-[background-color,color,transform,box-shadow] duration-300 ${sel ? "scale-110 bg-navy text-white shadow-[0_0_0_6px_rgb(36_142_203/0.18)]" : done ? "bg-navy/85 text-white" : "bg-white text-navy ring-2 ring-line group-hover:ring-navy"}`}
                >
                  {ph.step}
                </span>
                <span className="mt-3 font-display text-lg font-semibold text-ink">{ph.title}</span>
                <span className="text-sm text-muted">{ph.duration}</span>
                <span aria-hidden className="mt-3 block h-1 w-full max-w-[9rem] overflow-hidden rounded-full bg-line">
                  {sel && (
                    <span
                      key={active}
                      className={`ps-bar block h-full w-full rounded-full bg-action ${reduce || !playing ? "ps-bar-static" : ""}`}
                      style={{ animationDuration: `${STEP_MS}ms`, animationPlayState: running ? "running" : "paused" }}
                      onAnimationEnd={next}
                    />
                  )}
                  {done && <span className="block h-full w-full rounded-full bg-navy/60" />}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div id={`${base}-p`} role="tabpanel" aria-labelledby={`${base}-t${active}`} className="mt-6">
        <div
          key={active}
          className="ps-panel grid gap-6 rounded-[var(--radius-card)] border border-line bg-white p-6 shadow-[var(--shadow-card)] md:grid-cols-[1.3fr_1fr] md:p-8"
        >
          <div>
            <p className="eyebrow">
              Step {p.step} &middot; {p.duration}
            </p>
            <h3 className="text-h3 mt-2">{p.title}</h3>
            <p className="mt-3">{p.description}</p>
            <h4 className="eyebrow mb-3 mt-6 !text-ink">Deliverables</h4>
            <ul className="grid gap-2 sm:grid-cols-2">
              {p.deliverables.map((d, i) => (
                <li key={d} className="ps-item flex gap-2.5" style={{ ["--i" as string]: i }}>
                  <FileText aria-hidden className="mt-0.5 h-4 w-4 flex-none text-[#1d6fb8]" />
                  {d}
                </li>
              ))}
            </ul>
          </div>
          <div className="ps-outcome flex flex-col justify-center rounded-xl bg-green-tint p-6">
            <Target aria-hidden className="h-7 w-7 text-navy" />
            <h4 className="eyebrow mb-2 mt-3 !text-ink">Exit when</h4>
            <p className="font-display text-lg font-semibold text-ink">{p.outcome}</p>
          </div>
        </div>
      </div>

      {!reduce && (
        <button
          type="button"
          onClick={() => setPlaying((v) => !v)}
          className="mt-4 inline-flex min-h-11 items-center gap-2 rounded-full px-3 text-sm font-semibold text-action hover:bg-blue-tint"
        >
          {playing ? (
            <>
              <Pause aria-hidden className="h-4 w-4" />
              Pause the walkthrough
            </>
          ) : (
            <>
              <Play aria-hidden className="h-4 w-4" />
              Play the walkthrough
            </>
          )}
        </button>
      )}
    </div>
  );
}
