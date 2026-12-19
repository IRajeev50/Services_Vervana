# Vervana design system (services.vervana.in)

Tokens match the live vervana.in stylesheet so both properties read as one brand.
Code lives in `src/styles/globals.css`. Use only these tokens.

## Colour (light)
| Token | Hex | Use |
|---|---|---|
| `--bg` | #F6EDE0 | cream page |
| `--surface` | #FDF9F1 | cards, panels, inputs |
| `--surface-2` | #FBF5EA | secondary panels, row hover |
| `--border` | #E7DAC6 | hairlines |
| `--border-strong` | #DCCBB0 | input borders, table heads |
| `--ink` | #302619 | primary text, primary button |
| `--ink-2` | #6F6455 | secondary text (5.0:1 on bg) |
| `--olive` | #5E6E3C | brand, links, rules (4.8:1 on bg) |
| `--olive-deep` | #47542D | link hover, headings accent |
| `--olive-soft` | #E8EED7 | soft fills |
| `--rust` | #B4532C | accent, **max twice per page**, large or non-text only |
| `--rust-deep` | #8F3F1F | rust used as small text (6.3:1) |

## Colour (dark sections only)
`--bg #201914` · `--surface #31281F` · `--border #3A3026` · `--ink #F3EBDD` · `--ink-2 #BCAE99` · `--olive #93A862` · `--rust #D67A4C`.
Never stack two dark sections.

## Type
- Display: Fraunces 400/500/600, `letter-spacing: -0.02em`, line-height 1.05.
- Body: Inter 17px/1.65 (16px/1.6 mobile), paragraphs max 62ch.
- Mono: JetBrains Mono, 11px uppercase, +0.14em tracking, for labels, specs, lot numbers, timestamps.
- h1 `clamp(2.75rem, 5.5vw, 4.75rem)` · h2 `clamp(1.875rem, 3.5vw, 2.875rem)` · h3 1.375rem.
- Numbers: `tabular-nums`.

## Space
4px base. Scale 4 8 12 16 24 32 48 64 96 128.
Page margin 96px desktop, 48px tablet, 24px mobile. 12-column grid, 24px gutter. Max page width 1440px.
Section padding 128px desktop, 64px mobile.

## Shape
- Radius: 4px inputs and buttons, 8px cards and images, 999px pills (status only).
- Shadow: one only, `0 20px 60px rgba(48,38,25,.08)`, on hover of interactive cards.
- 1px hairlines instead of cards wherever a card is not needed.

## Buttons
- Primary: ink background, cream text. Hover darkens 8%. No gradient, no transform.
- Secondary: 1px ink border, ink text.
- On dark: cream background, ink text.
- Focus: 2px ink outline, 2px offset (cream-on-dark inside dark sections).

## Motion
120ms micro, 240ms standard, 480ms entrance. Ease `cubic-bezier(.22,1,.36,1)`.
Entrances: opacity + 16px rise, once, 60ms stagger. Process line draws left to right over 600ms.
The 3D hero is the only continuous motion. Animate transform and opacity only.
`prefers-reduced-motion`: everything static; the 3D hero becomes its poster image.

## Images
- All photography is stock (Unsplash/Pexels free licence); credits in `assets-src/photos/CREDITS.md`.
- One grade on every photo (`npm run images`): warm cream, olive shadows, greens muted.
- Footer carries "Some imagery is illustrative." No alt text or caption implies a pictured place, team or stock is Vervana's.
- No faces. No cold stores or facilities. Detail over wide shots.

## Never
Gradient text. Glassmorphism. Stock photos of facilities we do not operate, presented as ours.
Invented numbers. "Revolutionary", "cutting-edge", "AI-powered" as a claim. Emoji.
More than one accent colour per section. Testimonials or logo walls without written permission.
Cold-chain claims or imagery. Superlatives.
