import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    "**/.next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
    // Wrangler dev cache
    ".wrangler/**",
  ]),
  {
    // Static export with `images.unoptimized`: next/image adds no optimisation here.
    // Responsive images come from <Picture> (WebP srcset + JPEG fallback) in components/ui/index.tsx.
    rules: { "@next/next/no-img-element": "off" },
  },
]);

export default eslintConfig;
