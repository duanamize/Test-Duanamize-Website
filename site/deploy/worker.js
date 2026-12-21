// Cloudflare Worker for the static site. wrangler.jsonc routes only the old query-string URLs
// here (run_worker_first); every other request is served straight from the static assets,
// with public/_headers and public/_redirects applied.
// Maps match deploy/cloudfront-function.js (the CloudFront alternative): keep the two in step.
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

function redirect(url, path) {
  return Response.redirect(new URL(path, url).toString(), 301);
}

const worker = {
  async fetch(request, env) {
    const url = new URL(request.url);
    const path = url.pathname.replace(/\/$/, "");
    const service = url.searchParams.get("service");
    // Only redirect /services/ when it carries an old query, or it would loop onto itself
    if (path === "/services" && (service || url.pathname === "/services"))
      return redirect(url, SERVICE_MAP[service] ?? "/services/");
    if (path === "/case-study-details")
      return redirect(url, CASE_MAP[url.searchParams.get("caseStudy")] ?? "/case-studies/");
    return env.ASSETS.fetch(request);
  },
};

export default worker;
