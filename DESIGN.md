# Vervana Services design system (services.vervana.in)

Direction: **Produce story** (19 Dec 2026): the Market editorial base, made richer after you found it too
simple. Reference: Agrumea Farm for the scroll story, 3D produce, big type and full-width fruit photos, with
two Bucks Sauce accents: a bold colour panel per category, and a dial for the daily line. Motion and colour
carry the energy. The copy and the content rules stay exactly as they were.
Code: tokens in `src/styles/globals.css`, components in `src/components/`. Use only what is listed here.
Audit and reasoning: `docs/design-audit.md`.

## 1. Colour

Tokens match the vervana.in stylesheet so both sites read as one brand.

| Token | Hex | Role | Contrast on `bg` |
|---|---|---|---|
| `bg` | #F6EDE0 | page (cream paper) | |
| `surface` | #FDF9F1 | inputs, tables, panels | |
| `surface-2` | #FBF5EA | alternate section band | |
| `line` | #E7DAC6 | hairlines | |
| `line-strong` | #DCCBB0 | input borders, list rules | |
| `ink` | #302619 | text, primary button | 13.0:1 |
| `ink-2` | #6F6455 | secondary text | 5.0:1 |
| `olive` | #5E6E3C | brand: labels, links | 4.8:1 |
| `olive-deep` | #47542D | link hover | 7.0:1 |
| `olive-soft` | #E8EED7 | closing CTA band | |
| `rust` | #B4532C | accent: active nav underline, max 2 uses per page, non-text | |
| `rust-deep` | #8F3F1F | rust as small text, required marks | 6.3:1 |

**Status** (form feedback and notices only; always icon + text, never colour alone):
`success` #3F5F2A on `success-soft` #E8EED7 · `warning` #7A5200 on `warning-soft` #F6E7C4 ·
`error` #8F3F1F on `error-soft` #F6E1D6 · `info` #35566B on `info-soft` #DDE8EE. Each one is AA on its soft fill.

**Dark band** (one per page at most, used for the night section):
`night` #201914 · `night-2` #31281F · `night-line` #3A3026 · `night-ink` #F3EBDD · `night-ink-2` #BCAE99 ·
`night-olive` #93A862 · `night-rust` #D67A4C.

**Category colours** (the range panels only; each pair is AA, most AAA):

| Category | Panel | Text | Contrast |
|---|---|---|---|
| Apples & pome | #7A1E17 | cream #FDF9F1 | 9.9:1 |
| Guava & tropical | #C9D27A | ink | 9.2:1 |
| Citrus | #E89A3C | ink | 6.4:1 |
| Exotics | #7D1D4F | cream | 9.3:1 |
| Vegetables | #1F4D3A | cream | 9.2:1 |
| Seasonal | #F2C7B5 | ink | 9.6:1 |

**No dark theme.** The site is a paper object; the one dark band is the contrast.

## 2. Typography

| Role | Font | Size | Line height | Tracking | Class |
|---|---|---|---|---|---|
| Display (h1) | Fraunces 500 | clamp(2.75rem, 6.6vw, 6rem) | 1.0 | -0.025em | `h1` |
| Heading (h2) | Fraunces 500 | clamp(2rem, 4vw, 3.25rem) | 1.05 | -0.02em | `h2` |
| Subhead (h3) | Fraunces 500 | 1.5rem | 1.2 | -0.02em | `h3`, `text-h3` |
| Lead | Inter 400 | 1.25rem | 1.5 | 0 | `text-lead` |
| Body | Inter 400 | 1.0625rem (1rem under 768px) | 1.65 | 0 | default |
| Small | Inter 400/500 | 0.9375rem | 1.55 | 0 | `text-small` |
| Label | JetBrains Mono 500, uppercase | 0.75rem | 1.4 | +0.14em | `.mono`, `.eyebrow` |

- Seven steps only. No other sizes. 12px is the floor.
- Numbers in tables, times and counts: `tabular` (tabular-nums).
- Paragraph measure: 62ch (`prose-width`). Headings: 16 to 22ch, `text-wrap: balance`.
- Fonts are self-hosted via `next/font` (no layout shift). Mono loads without preload.

## 3. Space and layout

- 4px base. Scale: 4, 8, 12, 16, 24, 32, 48, 64, 96, 128.
- Container: max 1440px; side margins 24px (mobile), 48px (≥768), 96px (≥1280). `.container-site`.
- Grid: 12 columns, 24px gutter on desktop; one column on mobile.
- Section padding: 64px mobile, 128px ≥768 (`.section`). The hero uses 40/64px top.
- Rhythm: sections alternate `bg` and `surface-2`. Never two of the same tone side by side without a hairline.
- Component padding: inputs 16×10px, buttons 24×12px (lg) and 16×8px (sm), panels 24px.

## 4. Photography (the core of this direction)

Two forms only.

| Form | Component | Ratio | Use |
|---|---|---|---|
| **Plate** | `<Plate>` | 4:5 phone, 3:2 tablet, 21:9 desktop, full-bleed | home hero and night band; Sourcing hero. Never two plates back to back |
| **Inset** | `<Inset>` | 4:5 portrait or 3:2 landscape, 8px radius | page heroes (How we work, Quality, About), category tiles, What we supply index |

- Every photo has a mono caption: "Illustrative · what is in the frame". This keeps stock photos honest; the footer also says "Some imagery is illustrative."
- Use `position` on a Plate to keep the subject in frame across the three crops.
- One grade on every photo (`npm run images`): warm cream lift, olive shadows, greens muted, saturation −14%.
- Content: produce close-ups, crates, markets, orchards, roads. No faces. No cold stores or cold-chain imagery. No facilities shown as ours.
- No photo is used twice on the site.
- Swap path: replace the file in `assets-src/photos/` with the same name and run `npm run images`.

## 5. Components

Only what this site needs. Sidebars, tabs, tooltips, modals (other than the mobile menu) and charts are
**not** part of this system: there is no content that needs them.

| Component | File | Spec |
|---|---|---|
| Button | `ui/button.tsx` | Primary: ink fill, cream text, 4px radius, min-height 48 (lg) / 40 (sm). Secondary: 1px ink border. On-dark variants. One primary per view. Hover darkens 8%; no transforms. |
| Text link | `.text-link` | Olive, underlined, offset 5px; hover olive-deep. The secondary action next to a primary button. |
| Navigation | `layout/site-header.tsx` | Wordmark, 6 links, CTA. Full bar ≥1280px; menu button and sheet below that. Active page: ink text, rust underline. Solid cream after scroll, no blur. |
| Mobile menu | `layout/mobile-menu.tsx` | Radix sheet from the right, focus trapped, Esc closes and returns focus. Loaded on first tap. |
| Page hero | `blocks/page-hero.tsx` | Eyebrow, h1, lead; optional `plate`, `inset` or `aside`. |
| Section heading | `blocks/section-heading.tsx` | Eyebrow, h2, optional intro. |
| Hairline rows | lists across pages | 1px `line` or `line-strong` top rule, 24px padding. **Default for lists.** Cards are used only for the indent card and the contact panel. |
| Scroll hero | `blocks/scroll-hero.tsx` + `produce-ring-3d.ts` | Home. The first screen shows the headline and a ring of six procedural fruits, one per category. From 768px with WebGL, the section pins and each scroll step turns the next fruit to the front, with the category's name and SKUs beside it. Everyone else gets a still image of the ring. |
| Big marquee | `blocks/big-marquee.tsx` | One line of very large Fraunces type that slides sideways as you scroll. Decorative and `aria-hidden`. |
| Stacking steps | `blocks/stack-steps.tsx` | Numbered cards with a large olive number. From 1024px they stick and pile up as you scroll. |
| Category panels | `blocks/category-panels.tsx` | One colour panel per category: count, large name, numbered SKU list, photo. From 768px they stick and stack. 16px radius. |
| Dial timeline | `blocks/arc-timeline.tsx` | How we work. The section pins and a large dial turns to bring each step to the top, with the step large in the centre. Below 1024px, or with reduced motion, the plain list shows instead. |
| Indent card | `blocks/indent-card.tsx` | A sample indent line in mono and sans, Indent → PO → GRN pills; captioned "Illustrative". |
| Table | `blocks/sku-table.tsx`, `risk-table.tsx` | Surface fill, mono header, hairline rows, tabular numbers. Under 768px rows stack. |
| Category index | `/supply` | Sticky under the header; chips scroll sideways on phones, wrap on desktop. |
| Form | `blocks/enquiry-form.tsx` | Labels above fields, required marks, hints, inline errors, error summary that takes focus, sending state on the button. |
| Notice | `ui/notice.tsx` | Status message with icon, title and body: success, warning, error, info. |
| Status pill | indent card only | 999px radius, mono label. Pills mean state, never decoration. |
| Closing band | `blocks/cta-band.tsx` | Statement and primary action, then **Next →** to the following page in reading order. |
| Loading state | `blocks/lazy-enquiry-form.tsx` | A sized placeholder holds the form's space, so the page doesn't jump. |
| Empty state | n/a | No user-generated lists exist. Placeholder slots show a labelled neutral block. |

## 6. Visual treatments

- Radius: 4px for inputs and buttons, 8px for insets and tables, 16px for the stacking cards and category panels, 999px for status pills only. Plates are square-edged (full-bleed).
- Shadow: one, `0 20px 60px rgba(48,38,25,.08)`, on the indent card and the stacking step cards.
- Borders: 1px hairlines. No double borders.
- Icons: lucide, 16px inline with text, 1.5–2px stroke, `aria-hidden`. Arrows mean "goes somewhere".
- Hover: links change colour and underline; category tiles scale the photo by 1.03 over 480ms.
- Focus: 2px ink outline, 2px offset, on everything focusable (cream on the dark band).

## 7. Motion

- Durations: 120ms (micro), 240ms (standard), 480ms (entrances, image hover). Ease `cubic-bezier(.22,1,.36,1)`.
- Entrances: opacity plus a 16px rise, once, staggered 60ms. Hero text only on load; sections on scroll.
- Smooth wheel scrolling (Lenis, lerp 0.12) on desktop pointers only. It's off on touch devices and with reduced motion.
- Pinned scroll stories: the home ring (one step per category) and the How we work dial (one step per stage of the day). Pinning only happens where the 3D or the dial is actually running.
- Sticky stacking: the daily-line cards (from 1024px) and the category panels (from 768px).
- The marquee moves with scroll position, not on a timer.
- 3D: the home ring and the apple on What we supply. Both load after first paint, only at 768px or wider with WebGL, and they pause off-screen and in hidden tabs. The ring eases toward its scroll target, so it feels weighted.
- Page transitions: none. Next.js prefetching keeps navigation instant, which is better than an animation.
- Animate only transform and opacity.
- `prefers-reduced-motion`: all of it is off. There's no smooth scroll and no pinning, the 3D becomes still images, the dial becomes a list, and the marquee doesn't move.

## 8. Accessibility

WCAG 2.2 AA. Text contrast ≥4.5:1 (≥3:1 for large type). Touch targets 44px; inline links at least 24px.
One h1 per page, no skipped heading levels in the main content. A skip link is first in the tab order.
Every image has frame-only alt text. Form errors are announced and linked.

## Never

Gradient text. Glassmorphism or backdrop blur. More than one dark band. Invented numbers, clients,
testimonials, certifications or logos. Superlatives. Cold-chain claims or imagery. Emoji. Decorative
buttons or links that go nowhere. Vercel.
