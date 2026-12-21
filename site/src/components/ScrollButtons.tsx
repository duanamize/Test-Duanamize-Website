"use client";

import { useEffect, useState } from "react";
import { ArrowDown, ArrowUp } from "lucide-react";

/** Small, translucent "to top" / "to bottom" buttons in the bottom-right corner. */
export default function ScrollButtons() {
  const [state, setState] = useState({ top: false, bottom: true });

  useEffect(() => {
    let raf = 0;
    const check = () => {
      raf = 0;
      const y = window.scrollY;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setState({ top: y > 400, bottom: max - y > 400 });
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(check);
    };
    check();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  const go = (where: "top" | "bottom") => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({
      top: where === "top" ? 0 : document.documentElement.scrollHeight,
      behavior: reduce ? "auto" : "smooth",
    });
  };

  const btn =
    "flex h-10 w-10 items-center justify-center rounded-full bg-ink/35 text-white shadow-sm ring-1 ring-white/40 backdrop-blur transition-all duration-200 hover:bg-ink/85 focus-visible:bg-ink/85";

  return (
    <div className="pointer-events-none fixed bottom-[max(6rem,calc(env(safe-area-inset-bottom)+5.5rem))] right-[max(0.75rem,env(safe-area-inset-right))] z-40 flex flex-col gap-2 print:hidden">
      <button
        type="button"
        onClick={() => go("top")}
        aria-label="Back to top"
        title="Back to top"
        tabIndex={state.top ? 0 : -1}
        className={`${btn} ${state.top ? "pointer-events-auto opacity-100" : "translate-y-1 opacity-0"}`}
      >
        <ArrowUp aria-hidden className="h-4 w-4" />
      </button>
      <button
        type="button"
        onClick={() => go("bottom")}
        aria-label="Go to bottom of page"
        title="Go to bottom"
        tabIndex={state.bottom ? 0 : -1}
        className={`${btn} ${state.bottom ? "pointer-events-auto opacity-100" : "-translate-y-1 opacity-0"}`}
      >
        <ArrowDown aria-hidden className="h-4 w-4" />
      </button>
    </div>
  );
}
