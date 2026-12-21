import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const read = (path) => readFileSync(new URL(path, import.meta.url), "utf8");
const rules = read("../public/_redirects")
  .split("\n")
  .filter((l) => l.trim() && !l.startsWith("#"))
  .map((l) => l.trim().split(/\s+/));
const content = JSON.parse(read("../content/content.json"));
const livePages = new Set([
  "/services/",
  "/case-studies/",
  ...content.services.map((s) => `/services/${s.slug}/`),
  ...content.caseStudies.items.filter((c) => c.published !== false).map((c) => `/case-studies/${c.slug}/`),
]);

test("every rule is a permanent redirect to a live page", () => {
  for (const [from, to, code] of rules) {
    assert.equal(code, "301", from);
    assert.ok(livePages.has(to), `${from} -> ${to}: target is not a live page`);
  }
});

test("no rule shadows a live page or chains into another rule", () => {
  const sources = new Set(rules.map(([from]) => from));
  for (const [from, to] of rules) {
    assert.ok(!livePages.has(from), `${from} is a live page`);
    assert.ok(!sources.has(to), `${from} -> ${to} chains`);
  }
});

test("each retired path redirects with and without the trailing slash", () => {
  const sources = new Set(rules.map(([from]) => from));
  for (const from of sources) {
    const other = from.endsWith("/") ? from.slice(0, -1) : `${from}/`;
    assert.ok(sources.has(other), `missing ${other}`);
  }
});

test("matches the CloudFront alternative (deploy/cloudfront-function.js)", () => {
  const src = read("./cloudfront-function.js");
  const retired = new Function(`${src.match(/var RETIRED = \{[\s\S]*?\};/)[0]} return RETIRED;`)();
  const slashed = Object.fromEntries(rules.filter(([from]) => from.endsWith("/")).map(([from, to]) => [from, to]));
  assert.deepEqual(slashed, retired);
});
