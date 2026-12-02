import type { NextConfig } from "next";

// Static export for S3 + CloudFront. Redirects and security headers live in
// deploy/cloudfront-function.js and deploy/response-headers-policy.json because
// static exports cannot use next.config redirects() or headers().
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
