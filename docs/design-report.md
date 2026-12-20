# Design-system pass: report

Direction: **C, Market editorial** (your pick, 19 Dec 2026). The audit, references and the three options are in `docs/design-audit.md`. The system itself is in `DESIGN.md`.

## What changed

- **Photo-led pages.** There are two photo forms: the full-bleed *Plate* (4:5 on phones, 3:2 on tablets, 21:9 on desktop) and the *Inset* (4:5 or 3:2).
  - Each photo carries the caption "Illustrative · …", and no photo appears twice.
  - Home has the market crates in the hero and the night road in the dark section.
  - The Sourcing page uses the orchard.
  - How we work, Quality and About have portrait insets.
  - What we supply has a photo beside each category's SKU table.
- **The 3D apple moved** from the home hero to the What we supply hero. It still loads after the page appears, only at 768px or wider, and shows a still image when reduced motion is on.
- **Type scale cut from 11 sizes to 7:** label 12, small 15, body 17, lead 20, h3 24, h2, h1. Display sizes went up for the editorial look. Mono labels went from 11px to 12px.
- **Status colours added:** success, warning, error and info, each AA-compliant on its soft fill. A shared `Notice` component now shows the form's error summary and its "not sent" message, and the latter now offers the email address as a fallback.
- **One list style:** bordered cards are now hairline rows everywhere. The only cards left are the indent card and the contact panel.
- **A Next link on every inner page**, in the closing band. It follows this order: How we work, Quality, What we supply, Who we work with, Sourcing, About.
- **The category index on What we supply now sticks under the header.** It scrolls sideways on phones.
- **The home page no longer repeats the daily line.** The night section is now a single paragraph plus the photo. Section backgrounds alternate strictly.
- **Fixed: a bug that could hide text.** The class-merging helper didn't know the new size names and dropped colour classes. That turned the header button's text the same colour as its background. The helper now knows the type scale.
- **Fixed: tap targets.** The footer Privacy link and the contact email link now have 44px tap targets.

## QA (production build, tested here)

| Check | Result |
|---|---|
| Screenshots | 50 screenshots: 10 pages at 360, 390, 768, 1280 and 1440, plus home with reduced motion, in `screenshots/` |
| Horizontal overflow at 360 and 1280 | None on any of the 8 main pages |
| Tap targets under 24px | None. The consent checkbox is 20px, but its label is clickable. |
| Text sizes in use | 12, 15, 16 (body on mobile and buttons), 17, 20, 24, h2, h1. The wordmark is a logotype. |
| Keyboard | Skip link first, visible focus rings, logical order |
| Mobile menu | Opens on Enter, traps focus, Esc closes it and returns focus |
| Form | An empty submit focuses the error summary and lists all 8 fields. A valid submit goes to /thank-you. |
| Enquiry API | Invalid input gets 400. The honeypot gets a silent 200. The 6th request in a minute gets 429. |
| Reduced motion | No transforms. Hero text fades without moving. No 3D. |
| Banned-words check | Pass |

**Lighthouse mobile** (performance / accessibility / best practices / SEO)

| Page | Scores | LCP |
|---|---|---|
| Home | 92 / 100 / 100 / 100 | 3.3 s |
| How we work | 93 / 100 / 100 / 100 | 3.2 s |
| What we supply | 98 / 100 / 100 / 100 | 2.2 s |
| Quality | 98 / 100 / 100 / 100 | 2.4 s |
| Who we work with | 99 / 100 / 100 / 100 | 0.8 s |
| Sourcing | 92 / 100 / 100 / 100 | 3.2 s |
| About | 99 / 100 / 100 / 100 | 2.2 s |
| Contact | 100 / 100 / 100 / 100 | 0.8 s |

Performance dropped a few points on the photo-led pages. That's the cost of a large first photo, and it's the trade-off this direction makes.

## Limits and recommended next steps

1. **Your own photos.** This direction depends on them. The stock set is graded to match, but several images are loose matches: the night road, the lettuce crate and the gloved hands. Shoot the same frames with your crates, grading table and a dispatch at night, then run `npm run images`.
2. **I couldn't open the reference galleries.** Awwwards, Godly, Land-book, Mobbin and Refero are blocked from this environment, so there are no reference screenshots. The references I used are listed in the audit.
3. **Still placeholders:**
   - a "scale" photo
   - phone and WhatsApp numbers
   - privacy text
   - official Hyperpure by Zomato and Zepto logo files
   - confirmation of the email inbox and address
4. **Faster first photo on phones.** If LCP matters more than size, crop the home plate to a separate 4:5 file for phones, instead of cropping the wide image.
5. **Not built, on purpose:** modals, tabs, tooltips, sidebars and charts. This site has no content that needs them (see DESIGN.md §5).

---

## Update: Produce story (Agrumea base + Bucks accents)

You found the editorial version too simple and picked this reference mix.

- **Home:**
  - The site opens on a pinned scroll story. A 3D ring of six fruits, one per category, turns as you scroll, and each category's name and SKUs appear beside it.
  - A large sliding line of type follows: "Graded · Packed · On indent · Delhi NCR".
  - The daily line is now numbered cards that stack as you scroll.
  - A full-width market photo comes next.
  - The range is shown as six bold colour panels, one per category, that also stack.
- **How we work:** the daily line is a dial that turns as you scroll.
- **Everywhere:** smooth wheel scrolling on desktop.
- **On phones and with reduced motion:** everything falls back to static layouts. There's no pinning, the 3D becomes still images, and the dial becomes a list.
- **QA:**
  - Nothing spills off the edge at 360px or 1280px on any page, and there are no small tap targets.
  - Keyboard, the mobile menu and the form all pass.
  - Lighthouse mobile: home 100 performance and 100 accessibility; How we work 92 and 100.
  - The banned-words check passes.
