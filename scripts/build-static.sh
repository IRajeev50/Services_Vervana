#!/usr/bin/env bash
# Static build for file hosting (Hostinger shared hosting / public_html).
# Output: out/ and services-vervana-static.zip (upload and extract into the site's folder).
set -euo pipefail
cd "$(dirname "$0")/.."

# Route handlers can't be exported; the PHP script in hosting/static/api replaces it.
# Metadata routes need "force-static" for export, which the Node build (cacheComponents)
# rejects, so it's added only for this build. Everything is put back on exit.
META="src/app/robots.ts src/app/sitemap.ts src/app/opengraph-image.tsx"
restore() {
  [ -d src/app/_api_node ] && mv src/app/_api_node src/app/api
  for f in $META; do [ -f "$f.static-bak" ] && mv "$f.static-bak" "$f"; done
  return 0
}
trap restore EXIT
mv src/app/api src/app/_api_node
for f in $META; do
  cp "$f" "$f.static-bak"
  printf 'export const dynamic = "force-static";\n' >> "$f"
done

rm -rf out
STATIC_EXPORT=1 npx next build

cp -R hosting/static/. out/
rm -f services-vervana-static.zip
(cd out && zip -qr -X ../services-vervana-static.zip .)
echo "Static site ready: out/ and services-vervana-static.zip"
