import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import worker from "./worker.js";

const PASSED = "passed to assets";
const env = { ASSETS: { fetch: () => new Response(PASSED) } };
const get = (path) => worker.fetch(new Request(`https://example.org${path}`), env);
const location = async (path) => {
  const res = await get(path);
  assert.equal(res.status, 301, `${path} should redirect`);
  return new URL(res.headers.get("location")).pathname;
};

test("old ?service= links go to the new service lines", async () => {
  assert.equal(await location("/services?service=lean-six-sigma"), "/services/process-excellence/");
  assert.equal(await location("/services?service=ai-machine-learning"), "/services/ai-products-transformation/");
  assert.equal(await location("/services?service=technology-consulting"), "/services/ai-ops-sre/");
});

test("unknown or missing keys fall back to the hub pages", async () => {
  assert.equal(await location("/services?service=nope"), "/services/");
  assert.equal(await location("/services"), "/services/");
  assert.equal(await location("/case-study-details?caseStudy=nope"), "/case-studies/");
  assert.equal(await location("/case-study-details/"), "/case-studies/");
});

test("old ?caseStudy= links go to the matching story", async () => {
  assert.equal(
    await location("/case-study-details?caseStudy=healthcare-ai-transformation"),
    "/case-studies/hospital-excellence-programme/",
  );
});

test("Object.prototype keys never become redirect targets", async () => {
  for (const key of ["constructor", "__proto__", "toString", "hasOwnProperty"]) {
    assert.equal(await location(`/services?service=${key}`), "/services/");
    assert.equal(await location(`/case-study-details?caseStudy=${key}`), "/case-studies/");
  }
});

test("everything else is served from the static assets", async () => {
  assert.equal(await (await get("/services/")).text(), PASSED);
  assert.equal(await (await get("/about/")).text(), PASSED);
});

test("wrangler routes only the old paths to the Worker, never the real /services/ page", () => {
  // _headers (CSP, HSTS) does not apply to Worker responses, so a real page must not be routed here
  const config = readFileSync(new URL("../wrangler.jsonc", import.meta.url), "utf8");
  const routes = JSON.parse(config.match(/"run_worker_first":\s*(\[[^\]]*\])/)[1]);
  assert.deepEqual(routes.sort(), ["/case-study-details", "/case-study-details/", "/services"]);
});
