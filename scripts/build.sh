#!/usr/bin/env bash
# Builds this checkout into out/. The same script runs on the dev machine and in
# GitHub Actions, so both give the same site. Usage: scripts/build.sh <site>
set -euo pipefail
cd "$(dirname "$0")/.."
site=${1:?usage: scripts/build.sh <site>}
export NEXT_PUBLIC_SITE_URL="https://$site.webdev.alacrity.ro"
export NEXT_PUBLIC_SERVER_URL="$NEXT_PUBLIC_SITE_URL" NEXT_TELEMETRY_DISABLED=1

# Next keeps query results between builds, which would hide edits to content/.
rm -rf .next/cache/fetch-cache out
npx --no-install next build
# Only the image step talks to the CMS, for uploads the pages reference.
NEXT_PUBLIC_PAYLOAD_API_URL=https://cms.alacrity.ro/api node scripts/bundle-static-assets.mjs out

[ -f out/index.html ] || { echo "error: no home page was built (content/pages/home.json)" >&2; exit 1; }
[ -f out/404.html ] || { echo "error: out/404.html is missing" >&2; exit 1; }
# Prototypes stay out of search engines.
printf '/*\n  X-Robots-Tag: noindex, nofollow\n' > out/_headers
echo "built $site: $(find out -name '*.html' | wc -l) pages, $(du -sh --apparent-size out | cut -f1)"
