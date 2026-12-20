#!/usr/bin/env bash
# Grep user-facing source for words the brief bans (section 0 and 15).
# Allowed exceptions (from the brief's own copy): "partner(s)" in growing-region /
# sourcing-partnership copy and the /partners route, "best-before", "bank credit",
# and Tailwind's "leading-*" classes.
set -u
cd "$(dirname "$0")/.."
fail=0
check() {
  local pattern="$1" allow="${2:-^$}"
  local hits
  hits=$(grep -rniE "$pattern" src public --include=*.ts --include=*.tsx --include=*.svg | grep -viE "$allow" || true)
  if [ -n "$hits" ]; then echo "FAIL: /$pattern/"; echo "$hits"; fail=1; else echo "ok:   /$pattern/"; fi
}
check 'GSTIN|vendor code|outlet|GRN count|₹'
check 'largest|number one|trusted by|india.s best|\bleading\b' 'leading-|leading-none|leading-snug'
check '\bbest\b' 'best-before'
check 'cold.chain|own farms|pan-india|certified'
check 'NABARD|NCDC|NAFED|SFAC|co-operative|cooperative'
check 'swiggy|instamart|bigbasket|amazon|flipkart|jiomart|dunzo'
check 'partner' 'growing-region partners|partnerships|/partners|PartnersPage|eyebrow="Partners"|id="partners"|Partner programme|sourcing#partners|Growing-Region Partners'
count=$(grep -rhoF "Open for more, working with a few." src | wc -l)
echo "info: 'Open for more, working with a few.' appears $count times (home tiles x2, partners x2, sourcing x1)"
exit $fail
