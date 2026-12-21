import { buildSearchIndex } from "@/features/search/build-index";

// Written to out/search-index.json by the static export; the search dialog loads it on first open.
export const dynamic = "force-static";

export function GET() {
  return Response.json(buildSearchIndex());
}
