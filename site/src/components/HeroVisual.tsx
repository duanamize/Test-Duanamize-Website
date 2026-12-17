/**
 * Hero story: an animated GIF (public/images/hero-story.gif, 640x360) that acts out the headline,
 * "Fix the process. Then make it intelligent."
 */
export default function HeroVisual() {
  return (
    <figure className="relative overflow-hidden rounded-[var(--radius-card)] shadow-[var(--shadow-card-hover)]">
      <img
        src="/images/hero-story.gif"
        alt="Fix the process. Then make it intelligent."
        width={640}
        height={360}
        fetchPriority="high"
        decoding="async"
        className="block h-auto w-full"
      />
    </figure>
  );
}
