"use client";

import { useRef, useState, type ReactNode } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

/** Manual carousel (no autoplay): arrows, slide counter, swipe via native scroll-snap. */
export default function Carousel({ slides, label }: { slides: { id: string; node: ReactNode }[]; label: string }) {
  const [index, setIndex] = useState(0);
  const track = useRef<HTMLDivElement>(null);
  const busy = useRef<ReturnType<typeof setTimeout> | null>(null);

  const go = (i: number) => {
    const n = (i + slides.length) % slides.length;
    setIndex(n);
    // ignore scroll events from this programmatic scroll so the live counter does not flicker
    if (busy.current) clearTimeout(busy.current);
    busy.current = setTimeout(() => {
      busy.current = null;
    }, 700);
    const el = track.current?.children[n] as HTMLElement | undefined;
    if (el && track.current)
      track.current.scrollTo({ left: el.offsetLeft - track.current.offsetLeft, behavior: "smooth" });
  };

  const onScroll = () => {
    const t = track.current;
    if (!t || busy.current) return;
    const w = (t.children[0] as HTMLElement)?.offsetWidth || 1;
    const n = Math.round(t.scrollLeft / (w + 24));
    if (n !== index) setIndex(Math.min(Math.max(n, 0), slides.length - 1));
  };

  return (
    <section aria-roledescription="carousel" aria-label={label}>
      <div
        ref={track}
        onScroll={onScroll}
        className="flex snap-x snap-mandatory gap-6 overflow-x-auto scroll-smooth pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {slides.map((s, i) => (
          <div
            key={s.id}
            role="group"
            aria-roledescription="slide"
            aria-label={`${i + 1} of ${slides.length}`}
            className="w-full flex-none snap-start md:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)]"
          >
            {s.node}
          </div>
        ))}
      </div>
      <div className="mt-4 flex items-center gap-3">
        <button
          type="button"
          onClick={() => go(index - 1)}
          aria-label="Previous slide"
          className="flex h-12 w-12 items-center justify-center rounded-full border-2 border-ink text-ink hover:bg-ink hover:text-white"
        >
          <ChevronLeft aria-hidden className="h-5 w-5" />
        </button>
        <button
          type="button"
          onClick={() => go(index + 1)}
          aria-label="Next slide"
          className="flex h-12 w-12 items-center justify-center rounded-full border-2 border-ink text-ink hover:bg-ink hover:text-white"
        >
          <ChevronRight aria-hidden className="h-5 w-5" />
        </button>
        <p className="ml-2 text-sm text-muted" aria-live="polite">
          {index + 1} / {slides.length}
        </p>
      </div>
    </section>
  );
}
