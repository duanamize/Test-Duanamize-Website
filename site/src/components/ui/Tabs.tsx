"use client";

import { useId, useRef, useState, type KeyboardEvent, type ReactNode } from "react";

/** Accessible pill tabs (WAI-ARIA tabs pattern, automatic activation). */
export default function Tabs({
  items,
  label,
  variant = "pill",
}: {
  items: { id: string; label: string; panel: ReactNode }[];
  label: string;
  variant?: "pill" | "underline";
}) {
  const [active, setActive] = useState(0);
  const base = useId();
  const refs = useRef<(HTMLButtonElement | null)[]>([]);

  const onKey = (e: KeyboardEvent, i: number) => {
    const last = items.length - 1;
    const next =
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
    if (next < 0) return;
    e.preventDefault();
    setActive(next);
    refs.current[next]?.focus();
    refs.current[next]?.scrollIntoView({ block: "nearest", inline: "nearest" });
  };

  const tabCls = (sel: boolean) =>
    variant === "pill"
      ? `min-h-12 whitespace-nowrap rounded-full border-2 px-5 font-semibold transition-colors ${sel ? "border-action bg-blue-tint text-ink" : "border-transparent bg-surface-alt text-body hover:bg-blue-tint"}`
      : `min-h-12 whitespace-nowrap border-b-[3px] px-4 font-semibold transition-colors ${sel ? "border-action text-ink" : "border-transparent text-muted hover:text-ink"}`;

  return (
    <div>
      <div
        role="tablist"
        aria-label={label}
        className={`-mx-1 flex gap-2 overflow-x-auto px-1 pb-2 [scrollbar-width:thin] sm:flex-wrap sm:overflow-visible ${variant === "underline" ? "border-b border-line" : ""}`}
      >
        {items.map((t, i) => (
          <button
            key={t.id}
            ref={(el) => {
              refs.current[i] = el;
            }}
            role="tab"
            type="button"
            id={`${base}-tab-${i}`}
            aria-selected={i === active}
            aria-controls={`${base}-panel-${i}`}
            tabIndex={i === active ? 0 : -1}
            onClick={() => setActive(i)}
            onKeyDown={(e) => onKey(e, i)}
            className={tabCls(i === active)}
          >
            {t.label}
          </button>
        ))}
      </div>
      {items.map((t, i) => (
        <div
          key={t.id}
          role="tabpanel"
          id={`${base}-panel-${i}`}
          aria-labelledby={`${base}-tab-${i}`}
          hidden={i !== active}
          tabIndex={0}
          className="tab-panel mt-6 focus-visible:outline-offset-4"
        >
          {t.panel}
        </div>
      ))}
    </div>
  );
}
