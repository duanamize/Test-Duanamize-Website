"use client";

import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";

const ALT = "Fix the process. Then make it intelligent.";

// Autoplay refusals (NotAllowedError) and interrupted plays (AbortError) are expected; the poster
// stays visible. Anything else, such as an undecodable file, is a real fault worth logging.
const play = (v: HTMLVideoElement) =>
  v.play().catch((e: DOMException) => {
    if (e.name !== "NotAllowedError" && e.name !== "AbortError") console.warn("Hero video cannot play:", e);
  });

/**
 * Hero story: a short looping video (public/images/hero-story.webm/.mp4, 640x360) that acts out
 * the headline. The poster is the final frame, which shows the headline,
 * so visitors who prefer reduced motion see the message without the animation.
 */
export default function HeroVisual() {
  const video = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  // Start only when the visitor has not asked for reduced motion
  useEffect(() => {
    if (video.current && !matchMedia("(prefers-reduced-motion: reduce)").matches) play(video.current);
  }, []);

  const toggle = () => {
    const v = video.current;
    if (!v) return;
    if (v.paused) play(v);
    else v.pause();
  };

  return (
    <figure className="relative overflow-hidden rounded-[var(--radius-card)] shadow-[var(--shadow-card-hover)]">
      <video
        ref={video}
        muted
        loop
        playsInline
        preload="none"
        poster="/images/hero-story-poster.webp"
        width={640}
        height={360}
        aria-label={ALT}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        className="block h-auto w-full"
      >
        <source src="/images/hero-story.webm" type="video/webm" />
        <source src="/images/hero-story.mp4" type="video/mp4" />
      </video>
      {/* WCAG 2.2.2: looping animation needs a pause control */}
      <button
        type="button"
        onClick={toggle}
        aria-label={playing ? "Pause animation" : "Play animation"}
        className="absolute bottom-3 right-3 inline-flex h-11 w-11 items-center justify-center rounded-full bg-ink/70 text-white hover:bg-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
      >
        {playing ? <Pause aria-hidden className="h-5 w-5" /> : <Play aria-hidden className="h-5 w-5" />}
      </button>
    </figure>
  );
}
