#!/usr/bin/env bash
# Lighthouse every page (mobile + desktop). Usage: lh_all.sh <base> <outdir>
BASE=$1; OUT=$2; mkdir -p "$OUT"
PATHS=$(curl -s "$BASE/sitemap.xml" | grep -oE '<loc>[^<]+' | sed 's|<loc>https://duanamize.org||')
for p in $PATHS; do
  n=$(echo "$p" | sed 's|^/||;s|/$||;s|/|_|g'); [ -z "$n" ] && n=home
  for ff in mobile desktop; do
    extra=""; [ $ff = desktop ] && extra="--preset=desktop"
    CHROME_PATH=/usr/bin/google-chrome timeout 180 lighthouse "$BASE$p" $extra --chrome-flags="--headless=new --no-sandbox" \
      --only-categories=performance,accessibility,best-practices,seo --output=json --output-path="$OUT/${n}_${ff}.json" --quiet || echo "FAILED $p $ff"
  done
done
echo LH_ALL_DONE
