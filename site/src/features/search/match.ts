// Site search matcher. Pure and dependency-free so it runs in the browser and under `node --test`.

/** One searchable page or page section, as written to /search-index.json at build time. */
export type SearchEntry = {
  title: string;
  url: string;
  /** Shown as a label on the result, e.g. "Service" or "Success story". */
  section: string;
  /** One-line description shown under the title. */
  summary: string;
  /** Short, high-signal words (e.g. industry, service line, technologies); searched with `section` at tag weight. */
  tags: string;
  /** Longer text that should still be findable; searched with `summary` at body weight. */
  body: string;
};

type Prepared = { entry: SearchEntry; title: string[]; tags: string[]; body: string[] };

// Title words count most, then tags, then body text
const WEIGHT = { title: 3, tags: 2, body: 1 } as const;

function words(s: string): string[] {
  return s
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .split(/[^a-z0-9]+/)
    .filter(Boolean);
}

/** Split every entry into words once, when the index loads. */
export function prepare(entries: SearchEntry[]): Prepared[] {
  return entries.map((entry) => ({
    entry,
    title: words(entry.title),
    tags: words(`${entry.section} ${entry.tags}`),
    body: words(`${entry.summary} ${entry.body}`),
  }));
}

/**
 * Entries in which every query word is a prefix of some word ("lean six" finds "Lean Six Sigma"),
 * best first. A word found in the title outranks one found only in the tags or body.
 * Ties keep index order, so the index decides which kinds of page come first.
 */
export function search(index: Prepared[], query: string, limit = 8): SearchEntry[] {
  const terms = words(query);
  if (!terms.length) return [];
  const hit = (list: string[], term: string) => list.some((w) => w.startsWith(term));

  const scored: { entry: SearchEntry; score: number }[] = [];
  for (const p of index) {
    let score = 0;
    for (const term of terms) {
      const best = hit(p.title, term)
        ? WEIGHT.title
        : hit(p.tags, term)
          ? WEIGHT.tags
          : hit(p.body, term)
            ? WEIGHT.body
            : 0;
      if (!best) {
        score = 0;
        break;
      }
      score += best;
    }
    if (score) scored.push({ entry: p.entry, score });
  }
  return scored
    .sort((a, b) => b.score - a.score) // stable: ties stay in index order
    .slice(0, limit)
    .map((s) => s.entry);
}
