import { test } from "node:test";
import assert from "node:assert/strict";
import { prepare, search, type SearchEntry } from "./match.ts";

const entry = (title: string, tags = "", body = ""): SearchEntry => ({
  title,
  url: `/${title.toLowerCase().replace(/\W+/g, "-")}/`,
  section: "Page",
  summary: "",
  tags,
  body,
});

const index = prepare([
  entry("Process Excellence", "Lean Six Sigma", "Operating model change"),
  entry("Hospital excellence programme", "Healthcare providers", "Lean Six Sigma ran as isolated projects"),
  entry("AI Ops and SRE", "Observability", "Incident response and reliability"),
  entry("Café operations", "Hospitality"),
]);
const titles = (q: string) => search(index, q).map((e) => e.title);

test("empty or punctuation-only queries return nothing", () => {
  assert.deepEqual(titles(""), []);
  assert.deepEqual(titles("  ?! "), []);
});

test("matches word prefixes, case-insensitively", () => {
  assert.deepEqual(titles("EXCEL"), ["Process Excellence", "Hospital excellence programme"]);
  assert.deepEqual(titles("relia"), ["AI Ops and SRE"]);
});

test("every query word must match", () => {
  assert.deepEqual(titles("lean healthcare"), ["Hospital excellence programme"]);
  assert.deepEqual(titles("lean observability"), []);
});

test("title and tag matches outrank body matches", () => {
  assert.deepEqual(titles("lean"), ["Process Excellence", "Hospital excellence programme"]);
});

test("a higher score beats an earlier position in the index", () => {
  const idx = prepare([entry("Ops", "", "lean"), entry("Lean ops")]);
  assert.deepEqual(
    search(idx, "lean").map((e) => e.title),
    ["Lean ops", "Ops"],
  );
});

test("scores add up across query words", () => {
  // "Beta": title + tag (3 + 2) outranks "Alpha": tag + tag (2 + 2), despite coming later
  const idx = prepare([entry("Alpha", "beta gamma"), entry("Beta", "gamma")]);
  assert.deepEqual(
    search(idx, "beta gamma").map((e) => e.title),
    ["Beta", "Alpha"],
  );
});

test("splits hyphens and dots into words", () => {
  const idx = prepare([entry("AI-Ops programme", "Industry 4.0")]);
  assert.equal(search(idx, "ops").length, 1);
  assert.equal(search(idx, "4 0").length, 1);
});

test("equal scores keep index order", () => {
  assert.deepEqual(
    search(prepare([entry("Beta tool"), entry("Alpha tool")]), "tool").map((e) => e.title),
    ["Beta tool", "Alpha tool"],
  );
});

test("ignores accents", () => {
  assert.deepEqual(titles("cafe"), ["Café operations"]);
});

test("respects the result limit", () => {
  assert.equal(search(index, "e", 2).length, 2);
});
