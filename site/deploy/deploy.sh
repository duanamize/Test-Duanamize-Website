#!/usr/bin/env bash
# Upload the static build to S3 and invalidate CloudFront.
# Usage: BUCKET=duanamize-org-site DISTRIBUTION_ID=E123ABC ./deploy/deploy.sh
set -euo pipefail
: "${BUCKET:?Set BUCKET}"; : "${DISTRIBUTION_ID:?Set DISTRIBUTION_ID}"
cd "$(dirname "$0")/.."
npm ci
npm run build
# Long cache for fingerprinted assets, short cache for HTML and data files
aws s3 sync out/ "s3://$BUCKET/" --delete --exclude "*.html" --exclude "*.txt" --exclude "*.xml" \
  --cache-control "public, max-age=31536000, immutable"
aws s3 sync out/ "s3://$BUCKET/" --delete --exclude "*" --include "*.html" --include "*.txt" --include "*.xml" \
  --cache-control "public, max-age=300, must-revalidate"
aws cloudfront create-invalidation --distribution-id "$DISTRIBUTION_ID" --paths "/*"
echo "Deployed to s3://$BUCKET and invalidated $DISTRIBUTION_ID"
