// Cloudflare Worker for the static site. wrangler.jsonc routes only the old query-string URLs
// here (run_worker_first); every other request is served straight from the static assets,
// with public/_headers and public/_redirects applied. _headers does not apply to responses from
// this Worker, so never route a real page (such as /services/) here: it would lose its CSP.
// Old links used /services?service=... (no trailing slash), which is all this needs to catch.
// Redirect targets are equivalent to deploy/cloudfront-function.js (the CloudFront alternative; keys
// that map to the /case-studies/ fallback there are left to the fallback here): keep the two in step.
const SERVICE_MAP = {
  "ai-machine-learning": "/services/ai-products-transformation/",
  "data-engineering": "/services/ai-products-transformation/",
  "industry-40": "/services/process-excellence/",
  "lean-six-sigma": "/services/process-excellence/",
  "technology-consulting": "/services/ai-ops-sre/",
  "blockchain-web3": "/services/",
};
const CASE_MAP = {
  "healthcare-ai-transformation": "/case-studies/hospital-excellence-programme/",
  "smart-manufacturing-revolution": "/case-studies/smart-manufacturing-revolution/",
  "supply-chain-intelligence-platform": "/case-studies/supply-chain-intelligence-platform/",
};

// Own keys only: "constructor" or "__proto__" must not resolve to Object.prototype members
const lookup = (map, key) => (key !== null && Object.hasOwn(map, key) ? map[key] : undefined);

function redirect(url, path) {
  return Response.redirect(new URL(path, url).toString(), 301);
}

const worker = {
  async fetch(request, env) {
    const url = new URL(request.url);
    const path = url.pathname.replace(/\/$/, "");
    // Only /services (no slash) reaches the Worker; /services/ is the real page
    if (url.pathname === "/services")
      return redirect(url, lookup(SERVICE_MAP, url.searchParams.get("service")) ?? "/services/");
    if (path === "/case-study-details")
      return redirect(url, lookup(CASE_MAP, url.searchParams.get("caseStudy")) ?? "/case-studies/");
    return env.ASSETS.fetch(request);
  },
};

export default worker;
