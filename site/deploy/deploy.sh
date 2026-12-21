#!/usr/bin/env bash
# Upload the static build to S3 and invalidate CloudFront.
# Usage: BUCKET=duanamize-org-site DISTRIBUTION_ID=E123ABC ./deploy/deploy.sh
set -euo pipefail
: "${BUCKET:?Set BUCKET}"; : "${DISTRIBUTION_ID:?Set DISTRIBUTION_ID}"
cd "$(dirname "$0")/.."
npm ci
npm run build
# Long cache for fingerprinted assets, short cache for HTML and data files (search-index.json),
# one day for images and video, which keep their names when replaced (matches public/_headers)
aws s3 sync out/ "s3://$BUCKET/" --delete --exclude "*.html" --exclude "*.txt" --exclude "*.xml" --exclude "*.json" \
  --exclude "images/*" --cache-control "public, max-age=31536000, immutable"
aws s3 sync out/ "s3://$BUCKET/" --exclude "*" --include "images/*" --cache-control "public, max-age=86400"
aws s3 sync out/ "s3://$BUCKET/" --delete --exclude "*" --include "*.html" --include "*.txt" --include "*.xml" \
  --include "*.json" --cache-control "public, max-age=300, must-revalidate"
aws cloudfront create-invalidation --distribution-id "$DISTRIBUTION_ID" --paths "/*"
echo "Deployed to s3://$BUCKET and invalidated $DISTRIBUTION_ID"
