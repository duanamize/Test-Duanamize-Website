// CloudFront Function (viewer-request, cloudfront-js-2.0).
// 1) 301-redirects old duanamize.org URLs to the new structure.
// 2) Serves /path/ as /path/index.html from the S3 origin (static export with trailingSlash).
var SERVICE_MAP = {
  "ai-machine-learning": "/services/ai-products-transformation/",
  "data-engineering": "/services/ai-products-transformation/",
  "industry-40": "/services/process-excellence/",
  "lean-six-sigma": "/services/process-excellence/",
  "technology-consulting": "/services/ai-ops-sre/",
  "blockchain-web3": "/services/",
};
var CASE_MAP = {
  "healthcare-ai-transformation": "/case-studies/hospital-excellence-programme/",
  "smart-manufacturing-revolution": "/case-studies/smart-manufacturing-revolution/",
  "supply-chain-intelligence-platform": "/case-studies/supply-chain-intelligence-platform/",
  "edtech-learning-transformation": "/case-studies/",
  "gaming-platform-optimization": "/case-studies/",
  "fintech-blockchain-scale": "/case-studies/",
};
// Retired pages (December 2026 restructure): five services became three service lines.
var RETIRED = {
  "/services/lean-six-sigma/": "/services/process-excellence/",
  "/services/industry-4-0/": "/services/process-excellence/",
  "/services/ai-machine-learning/": "/services/ai-products-transformation/",
  "/services/data-engineering/": "/services/ai-products-transformation/",
  "/services/technology-consulting/": "/services/ai-ops-sre/",
  "/case-studies/healthcare-ai-transformation/": "/case-studies/hospital-excellence-programme/",
  "/success-stories/": "/case-studies/",
};
var PATH_MAP = {};
for (var k in RETIRED) {
  PATH_MAP[k] = RETIRED[k];
  PATH_MAP[k.slice(0, -1)] = RETIRED[k];
  PATH_MAP[k + "index.html"] = RETIRED[k];
}

function redirect(location) {
  return {
    statusCode: 301,
    statusDescription: "Moved Permanently",
    headers: { location: { value: location }, "cache-control": { value: "max-age=86400" } },
  };
}

// Own keys only: "constructor" or "__proto__" must not resolve to Object.prototype members
function own(map, key) {
  return Object.prototype.hasOwnProperty.call(map, key) ? map[key] : undefined;
}

// eslint-disable-next-line @typescript-eslint/no-unused-vars -- CloudFront calls handler() by name
function handler(event) {
  var req = event.request;
  var uri = req.uri;
  var qs = req.querystring || {};

  if (uri === "/services" || uri === "/services/") {
    if (qs.service && qs.service.value) return redirect(own(SERVICE_MAP, qs.service.value) || "/services/");
  }
  if (uri === "/case-study-details" || uri === "/case-study-details/") {
    return redirect((qs.caseStudy && own(CASE_MAP, qs.caseStudy.value)) || "/case-studies/");
  }
  if (PATH_MAP[uri]) return redirect(PATH_MAP[uri]);

  // Add trailing slash to extension-less paths, then map to index.html
  if (!uri.includes(".")) {
    if (!uri.endsWith("/")) return redirect(uri + "/");
    req.uri = uri + "index.html";
  }
  return req;
}
