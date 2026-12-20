# services.vervana.in

Marketing website for **Vervana Services Private Limited**, a fresh fruits and vegetables supply business based in Delhi NCR, supplying Delhi NCR, Varanasi and Lucknow.

This guide is written for someone who can edit text files but does not write code.

---

## 1. What it's built with

- **Next.js 16** (App Router, React Server Components) with **TypeScript**
- **Tailwind CSS v4** for styling, with colour tokens in `src/styles/globals.css`
- **shadcn-style UI primitives** (button, input, sheet, accordion…) in `src/components/ui/`, built on Radix
- **motion** for the few animations, all switched off for visitors who ask for reduced motion
- **React Hook Form + Zod** for the enquiry form, **Resend** for email
- **No third-party hosting lock-in:** runs on any Node.js server. Analytics is off unless you add a Google Analytics 4 ID, which then shows a consent banner.

## 2. Folder map

```
src/
  app/                  One folder per page. page.tsx in each holds that page's layout and copy.
    page.tsx            Home
    how-we-work/        /how-we-work
    supply/             /supply
    quality/            /quality
    partners/           /partners
    sourcing/           /sourcing
    about/              /about
    contact/            /contact
    thank-you/          Shown after the form is sent
    privacy/            Privacy page (placeholder text, TODO)
    not-found.tsx       The 404 page
    api/enquiry/        The form's server code (email + Google Sheet)
    sitemap.ts, robots.ts, opengraph-image.tsx, icon.svg
  content/              ← MOST TEXT EDITS HAPPEN HERE
    site.ts             Navigation, contact details, platforms, stats strip, audience tiles
    supply.ts           Categories and SKUs, pack formats
    process.ts          How-supply-works steps, cities supplied, quality gates
    faq.ts              Empty for now (no FAQ copy in the brief)
  components/
    layout/             Header, footer, WhatsApp button, analytics
    blocks/             Page sections (hero, timeline, category grid, tables, form…)
    ui/                 Basic building blocks (buttons, inputs, menu sheet)
  lib/                  Form rules (schema.ts), SEO helpers, structured data
  styles/globals.css    Colours, fonts, spacing
public/
  images/README.md      List of photos still needed
  logos/                Hyperpure by Zomato and Zepto logos (text placeholders today)
scripts/                QA scripts (copy check, form test)
screenshots/            Mobile (390×844) and desktop (1440×900) captures of every page
```

## 3. Editing copy

- **Shared text** (nav labels, contact email, phone, SKUs, steps, cities supplied, quality gates) lives in `src/content/*.ts`. Change only the words between the quotes `"…"`. Keep the commas, brackets and quotes around them.
- **Page-specific text** (headings and paragraphs) lives in that page's `src/app/<page>/page.tsx`. Look for the sentence you want to change and edit only the words.
- An apostrophe inside page text is written as `&apos;` (for example `platform&apos;s`). Leave those as they are.
- After editing, run `npm run build`. If it fails, the message tells you the file and line.
- Then run `npm run check:copy` to make sure no banned words slipped in (see section 9).

## 4. Adding a SKU or a category

Open `src/content/supply.ts`.

- **Add a SKU:** add its name to the `skus` list of the right category, e.g. `"Plum",`. To show it on the home page card too, add it to `homeChips` (keep 3–5 chips).
- **Add a category:** copy a whole `{ id: …, … },` block, paste it below, and change `id` (short, lowercase, no spaces; it becomes `/supply#id`), `name`, `skus`, `homeChips` and `imageLabel`.
- **If the total changes from 36,** update the wording "Thirty-six SKUs" on the home page (`src/app/page.tsx`) and `/supply` (`src/app/supply/page.tsx`), the supply page intro ("Twenty-four fruits and twelve vegetables"), the `/supply` page title, and `STATS` in `src/content/site.ts`.

## 5. Swapping photos

The site now uses licensed stock photos (Unsplash License, credits in `assets-src/photos/CREDITS.md`), graded to one warm look. The footer says "Some imagery is illustrative." Replace them with your own photos when you have them.

1. Put the original photo in `assets-src/photos/` with the same file name as the one it replaces (for example `cat-apples.jpg`).
2. Run `npm run images`. This crops, grades and compresses every photo into `public/images/shots/` and updates `src/content/image-manifest.json`.
3. If the new photo shows something different, update its description (`alt`) in `src/content/images.ts`.
4. The hero apple is a 3D model drawn in the browser. Its still image is `public/images/hero/produce-poster-4x3.jpg`.

Never use cold-store or cold-chain photos.

## 6. Changing the WhatsApp number, email or phone

- **WhatsApp:** set `NEXT_PUBLIC_WHATSAPP_NUMBER` in the env file (digits only, with country code, e.g. `919812345678`), then rebuild and restart (section 11). While it is missing or still `91XXXXXXXXXX`, every WhatsApp button stays hidden.
- **Email, phone, address:** edit `CONTACT` in `src/content/site.ts`. Leave a value as `""` to hide it. The phone is empty today, so it is hidden.

## 7. Environment variables

Put these in `.env.local` on your computer and in `.env.production.local` on the server (never commit those files). A template is in `.env.example`. Variables starting with `NEXT_PUBLIC_` are baked in at build time, so rebuild after changing them.

| Name | What it is |
|---|---|
| `RESEND_API_KEY` | API key from resend.com |
| `ENQUIRY_TO_EMAIL` | Inbox that receives enquiries (e.g. `connectv@vervana.in`) |
| `ENQUIRY_FROM_EMAIL` | Sender address on a domain verified in Resend, e.g. `Vervana <enquiries@services.vervana.in>` |
| `LEADS_SHEET_WEBHOOK_URL` | Optional. Google Apps Script web-app URL that appends a row per enquiry |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | e.g. `919812345678` |
| `NEXT_PUBLIC_SITE_URL` | `https://services.vervana.in` |
| `NEXT_PUBLIC_GA_ID` | Optional. GA4 ID; turns on Google Analytics and its consent banner. Leave empty for no analytics |

Resend asks you to add a few DNS records to verify the sending domain. Use a subdomain (e.g. `services.vervana.in`) so the root domain's MX, SPF and DKIM stay untouched.

Without the three email variables, the form still works: in development it logs the enquiry to the terminal and shows the thank-you page.

## 8. Where form leads land

1. **Email** to `ENQUIRY_TO_EMAIL`, subject `New supply enquiry — {company}`. Hitting Reply goes to the person who wrote in.
2. **Google Sheet** (if `LEADS_SHEET_WEBHOOK_URL` is set): one row per enquiry with a timestamp and every field. Minimal Apps Script:
   ```js
   function doPost(e) {
     const d = JSON.parse(e.postData.contents);
     SpreadsheetApp.getActiveSheet().appendRow([d.timestamp, d.name, d.company, d.role, d.email, d.phone, d.buyerType, d.cities, d.volume, d.need]);
     return ContentService.createTextOutput("ok");
   }
   ```
   Deploy it as a web app ("Anyone" can access) and paste its URL into the variable.
3. The person who wrote in gets an **auto-reply**.

Spam protection: a hidden "website" field (bots fill it and are silently ignored) and a limit of 5 enquiries per minute per IP.

## 9. Content rules and the choices made

The copy follows the brief word for word, with these deliberate changes where the brief contradicted itself:

| Brief said | What the site does | Why |
|---|---|---|
| Azadpur is "India's largest" market | "Delhi's wholesale fruit and vegetable market" | Rule 4 bans superlatives |
| 36 SKUs = 23 fruits + 13 vegetables | 36 SKUs = **24 fruits + 12 vegetables**, with Red and Yellow Bell Pepper as two SKUs | That is what the SKU list actually contains |
| Programmes copy mentions "co-operatives" | "We work with farmer producer organisations on value-chain programmes." | Rule 3: name no co-operative or body |
| "Open for more, working with a few" exactly once each | Kept everywhere the brief places it: home tiles (×2), /partners HoReCa and sourcing partnerships, /sourcing partner programme | The brief's own page copy places it 5 times |
| Grep for "partner" finds nothing | The brief's own "growing-region partners", "Sourcing partnerships" and the /partners page are allowed | `npm run check:copy` exempts exactly those |
| Form "8 fields" | All 10 listed fields are built (9 inputs + consent) | Every listed field was asked for |
| Saffron `#E07A1F` button with white text | Buttons use a deeper saffron `#B95A0C` | White on `#E07A1F` is 3.0:1, below WCAG AA (4.5:1). `--saffron` is still in the tokens |
| shadcn `select` | A native `<select>` styled like the shadcn inputs | Lighter, and works with every mobile picker and screen reader |
| Home process cards "each with time chip" | Numbers only on home; times on /how-we-work | The home steps in the brief have no times; none were invented |

Things marked `TODO` in the code (search for `TODO`): client photos, official platform logos, contact phone, confirmation of the contact email and address, privacy policy text, FAQ copy, `sameAs` profile links, per-SKU pack sizes.

## 10. Running it

```bash
npm install
cp .env.example .env.local   # fill in what you have
npm run dev                  # http://localhost:3000
npm run build                # must pass with no errors
npm run lint
npm run check:copy           # banned-word check
npm run test:enquiry -- http://localhost:3000   # honeypot + rate limit test (needs the site running)
```

## 11. Deploying (any Node.js server, no Vercel)

The site is a standard Node.js app. Any host that runs Node 20+ works: Hostinger's Node.js hosting or VPS, a cloud VM, or your own server.

**Build and run on the server**
```bash
git clone https://github.com/IRajeev50/Services_Vervana.git && cd Services_Vervana
npm ci
cp .env.example .env.production.local   # fill in the real values
npm run build
cp -r public .next/standalone/ && cp -r .next/static .next/standalone/.next/
PORT=3000 node .next/standalone/server.js
```
Keep it running with a process manager, e.g. `npx pm2 start .next/standalone/server.js --name services-vervana` (set `PORT` in the environment), then `npx pm2 save`.

**Put it on services.vervana.in**
1. Point a web server (Nginx, Caddy, or the host's panel) at `http://127.0.0.1:3000` for `services.vervana.in`, with HTTPS (Let's Encrypt). Pass the `X-Forwarded-For` header so the form's rate limit sees real visitor IPs.
2. In **Hostinger DNS**, add one record for the subdomain only: an `A` record, host `services`, value = your server's IP (or a `CNAME` if your host gives a hostname). **Do not touch MX, SPF, DKIM or the root domain**: email runs on Hostinger.
3. Check that `https://services.vervana.in` loads with a valid certificate.
4. In Google Search Console, add the property `services.vervana.in`, verify it with the DNS TXT record it gives you (add that in Hostinger too), then submit `https://services.vervana.in/sitemap.xml`.
5. Send one real enquiry on the live site and confirm the email, the auto-reply and the Sheet row arrive.

**Updating the site later:** `git pull && npm ci && npm run build`, copy `public` and `.next/static` into `.next/standalone` again as above, then `npx pm2 restart services-vervana`.

## 12. QA status

See `screenshots/` for every page at 390×844 and 1440×900. Results from the last local production build are in the pull request description.
