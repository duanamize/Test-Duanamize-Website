// CloudFront Function (viewer-request, cloudfront-js-2.0).
// 1) 301-redirects old duanamize.org URLs to the new structure.
// 2) Serves /path/ as /path/index.html from the S3 origin (static export with trailingSlash).
var SERVICE_MAP = {
  "ai-machine-learning": "/services/ai-machine-learning/",
  "data-engineering": "/services/data-engineering/",
  "industry-40": "/services/industry-4-0/",
  "lean-six-sigma": "/services/lean-six-sigma/",
  "technology-consulting": "/services/technology-consulting/",
  "blockchain-web3": "/services/"
};
var CASE_MAP = {
  "healthcare-ai-transformation": "/case-studies/healthcare-ai-transformation/",
  "smart-manufacturing-revolution": "/case-studies/smart-manufacturing-revolution/",
  "supply-chain-intelligence-platform": "/case-studies/supply-chain-intelligence-platform/",
  "edtech-learning-transformation": "/case-studies/edtech-learning-transformation/",
  "gaming-platform-optimization": "/case-studies/gaming-platform-optimization/",
  "fintech-blockchain-scale": "/case-studies/"
};
var PATH_MAP = { "/success-stories": "/case-studies/", "/success-stories/": "/case-studies/" };

function redirect(location) {
  return { statusCode: 301, statusDescription: "Moved Permanently", headers: { location: { value: location }, "cache-control": { value: "max-age=86400" } } };
}

function handler(event) {
  var req = event.request;
  var uri = req.uri;
  var qs = req.querystring || {};

  if (uri === "/services" || uri === "/services/") {
    if (qs.service && qs.service.value) return redirect(SERVICE_MAP[qs.service.value] || "/services/");
  }
  if (uri === "/case-study-details" || uri === "/case-study-details/") {
    return redirect((qs.caseStudy && CASE_MAP[qs.caseStudy.value]) || "/case-studies/");
  }
  if (PATH_MAP[uri]) return redirect(PATH_MAP[uri]);

  // Add trailing slash to extension-less paths, then map to index.html
  if (!uri.includes(".")) {
    if (!uri.endsWith("/")) return redirect(uri + "/");
    req.uri = uri + "index.html";
  }
  return req;
}
