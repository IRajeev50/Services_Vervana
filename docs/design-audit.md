# services.vervana.in: design audit and direction proposal

Date: 19 Dec 2026 · Branch `build-site` at 3d93d73 · Status: **proposal, waiting for your pick before implementation**

## 1. Repository audit

- **Stack:** Next.js 16 (App Router, standalone output, self-hosted, no Vercel), React 19, Tailwind v4 with CSS-variable tokens, hand-written shadcn-style primitives on Radix, `motion` (lazy, reduced-motion aware), react-hook-form + zod/mini, Resend, three.js for the hero only.
- **Routes (8 public + 4 utility):** Home, How we work, What we supply, Quality, Who we work with (`/partners`), Sourcing, About, Contact; Thank you (noindex), Privacy (text pending), 404, OG image, sitemap, robots.
- **Components:** 8 UI primitives (button, input, label, select, textarea, accordion, sheet, separator), 21 section blocks, 7 layout pieces. Tokens live in `src/styles/globals.css` and are documented in `DESIGN.md` (65 lines, from the last redesign).
- **Content guardrails (from the first brief, unchanged):** no invented numbers, clients, testimonials or certifications; only FSSAI and GST registration; only Blinkit and Zepto logos under "Working with"; no cold-chain claims or imagery; no superlatives; English only.

## 2. UX and visual audit

Measured on the production build at 360 px and 1280 px on all 8 main pages, plus screenshots at 390, 768 and 1440 px.

**Strengths**
- One clear primary action everywhere ("Start a supply conversation"), one form, and a process-first story (indent → dispatch → GRN) that matches how buyers think.
- No horizontal overflow at 360 px on any page. Lighthouse mobile: accessibility 100, performance 93–97.
- Restrained palette, one shadow, hairline structure, mono metadata. Keyboard, focus rings, menu focus trap and reduced motion already tested.

**Visual inconsistencies**
- **Too many type sizes:** 11 different text sizes per page (14, 15, 16, 17, 18, 20, 22, 24, 26, 28, 30 px). The scale should be 7 steps.
- **Two list languages:** some lists are hairline rows (home quality, buyers), others are bordered cards (sourcing channels, partners). Pick one per job.
- **Image sizes are ad hoc:** the Sourcing market photo runs full-bleed at 3:2 and dominates the page, while other photos sit in half columns. There's no rule for image ratio and width.
- **Section rhythm:** most sections alternate cream and surface backgrounds. Some pages stack two of the same tone, so the edge between them disappears.

**UX problems**
- On inner pages, the CTA band is the only path forward. There's no "next page" link to continue the story (How we work → Quality → What we supply).
- What we supply has a long SKU table with no way to jump between categories on mobile.
- The home process section (indent card + 6 steps + night section) tells the daily line twice.

**Accessibility issues**
- The footer "Privacy" link is 20 px tall (target should be 24 px minimum, 44 px preferred on touch).
- Mono labels at 11 px are at the edge of legibility on mobile. 12 px is the proposed minimum.
- The consent checkbox box is 20 px, but its label is clickable, so the target passes. Keep it that way.

**Missing components** (only the ones this site actually needs)
- A "next step" pager for inner pages.
- A sticky category index for What we supply (anchor chips on mobile, side list on desktop).
- Form states: success inline (today we redirect), field-level loading on submit, and a clear "sending failed, email us" state.
- Status tokens: success, warning, error and info colours are not defined yet. Only error exists.
- Empty and loading states: the lazy-loaded form needs a sized skeleton so the page doesn't jump.

**Not needed, deliberately:** sidebars, modals (beyond the mobile menu), tabs, tooltips, dashboards and data charts. This is a marketing site with one form. Adding them would be decoration, which your brief rules out.

## 3. Design references

I couldn't open Awwwards, Godly, Land-book, Mobbin or Refero from this environment because the network blocks them, so there are no reference screenshots here. These references come from well-known public sites:

| Reference | Why it works | Adopt | Do not copy |
|---|---|---|---|
| **Natoora** (natoora.com), a seasonal produce supplier to restaurants | It's the closest business to Vervana: B2B fresh produce, with credibility built through sourcing detail rather than claims | Tight, honest produce photography; sourcing regions named plainly; a quiet serif | Their brand, palette and consumer shop |
| **Linear** (linear.app) | Hierarchy comes from hairlines, mono metadata and small status pills, not boxes | Hairline rows, a 4/8 px radius discipline, status pills for real states only | The dark-first look, glow gradients and product UI |
| **Stripe Press** (press.stripe.com) | Editorial serif on warm paper, long readable measure | Display serif, generous leading, 62ch measure | The heavy illustration and book metaphors |
| **Flexport** (flexport.com), B2B logistics | It explains an operational process to buyers quickly | A process-first information architecture, "how it works" before "who we are", and clear primary and secondary actions | The enterprise stock imagery and the volume of claims |
| **GOV.UK Design System** | Forms that work for everyone | An error summary at the top, labels above fields, hints, no placeholder-as-label | The visual style |

## 4. Design direction: three options

**A. Field ledger, refined (recommended).** Keep today's cream paper, ink and olive, mono "operations" labels, the indent card and the hairline rows. Tighten it into a real system: a 7-step type scale, 12 px label minimum, one list language, image ratio rules, status colours, a next-step pager, a category index, and better form states. It keeps everything that already scores well and fixes the inconsistencies above. It's the lowest risk, and it reads like a careful supplier, not a template.

**B. Operations console.** A Linear-style, data-forward look: darker surfaces, more mono, the daily line drawn as a live-looking timeline. It feels technical and modern, but it moves away from food, and the "live" feel invites numbers we're not allowed to publish.

**C. Market editorial.** Natoora-style and photo-led: large full-bleed produce and market photography, with minimal UI. It's warm and premium, but it depends on real photos you don't have yet. With stock photos it would look generic.

Recommendation: **A** now, then move toward C once your own photos exist.

## 5. UX architecture (applies to option A)

- **Information architecture:** unchanged, with 8 pages. Primary nav: How we work, What we supply, Quality, Who we work with, Sourcing, About. Contact sits in the CTA.
- **Journeys:**
  - A quick-commerce buyer goes Home → How we work → What we supply → Contact.
  - An HoReCa buyer goes Home → What we supply → Quality → Contact.
  - An FPO or grower goes Home → Sourcing → Contact.
  - The next-step pager follows these paths.
- **Actions:**
  - Primary: one ink button per view, "Start a supply conversation".
  - Secondary: an olive text link.
  - Never two primary buttons side by side.
- **Responsive behaviour:**
  - Mobile is single column, with the category index as horizontally scrolling chips.
  - Tables become stacked rows below 768 px.
  - The full nav shows from 1280 px; below that there's a menu button.
- **Accessibility:**
  - WCAG 2.2 AA.
  - Touch targets of 44 px, and 24 px minimum for inline links.
  - Visible focus.
  - Reduced motion removes all movement and the 3D hero.

## 6. What happens after you pick

1. DESIGN.md expanded to the full spec: colour including status colours, the type scale, spacing and grid, components, visual treatments and motion.
2. Component library updates and a `/design` reference page (noindex) showing every token and component.
3. Page-by-page pass.
4. QA at 1440, 1280, 768, 390 and 360 px, with screenshots.
5. Interaction tests and an accessibility and performance report.
6. A list of remaining limitations.
