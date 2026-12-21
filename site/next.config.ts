import type { NextConfig } from "next";

// Static export, served by Cloudflare Workers static assets (wrangler.jsonc). Static exports cannot
// use next.config redirects() or headers(), so they live in public/_headers, public/_redirects and
// deploy/worker.js (or, for the CloudFront alternative, deploy/cloudfront-function.js and
// deploy/response-headers-policy.json).
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  poweredByHeader: false,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
