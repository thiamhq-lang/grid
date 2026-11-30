# Project notes for Claude

Portfolio website for Nabeela Mohamed (digital design student, Yrgo). Plain HTML/CSS/JS, no framework, no build step.

## Source of truth: Figma
- File: https://www.figma.com/design/dxjd7ioEeHb3gU9r0Wq4tH/Portfolio-Nabeela
- Look and feel: **Moodboard › Layout** (huge lowercase words, small uppercase mono, numbered list, colour blocks),
  **Moodboard › Typography I'll use**, **Moodboard › Colours**.
- Components and tokens: **Design Foundations › Blocks**, **Cards & links**, **Work in progress**.
- Latest homepage content: **Ready design › Main try** (desktop 1440, mobile 375).
- Always read the Figma **annotations** (Dev Mode, tag "Interaction") for behaviour.
- Make a plan before building. Keep one topic per chat.

## Design tokens (mirror the Figma variables)
- Colours: black `#111111`, off-white `#F6F4F0`, dark green `#1E3A2F`, dark red `#6E1414` (accent),
  secondary text 62% black, borders 18% black.
- Breakpoint: desktop ≥ 768px (12 cols, margin 32, gap 32, gap-lg 80); mobile < 768px (6 cols, margin 16, gap 16, gap-lg 40).
- Type: Heading 128/60, Subheading 32/24, Body 24/18, Link L 48/32, Link S 24/20, Label 13/12 uppercase (desktop/mobile).
  Headings Satoshi (Black / Bold, from Fontshare), everything else DM Mono.
- Image ratios: 4:5, 3:2, 16:9, 16:10, 6:5, 1:1. Corner radius 0.

## Pages
- `index.html` — home. `work/portfolio-system.html`, `work/layout-studies.html` — case studies.
- Projects 03 and 04 are empty colour-block slots until there is real work.

## Conventions
- All tokens live at the top of `css/styles.css`. Use them, never hard-code colours or sizes.
- Grid placement uses `grid-column` with the same spans as the Figma components.
- Images: put originals in `images/originals/`, run `python3 scripts/build-images.py`, use `<picture>` with WebP + JPEG `srcset`. Lazy-load anything below the first screen.
- Slider controls: `#arrow_back` / `#arrow_forward`, one card per step, disabled at the ends, hidden on phones.
  On phones, tapping the outer 25% left/right of the slider moves one card.
- Header, phone menu and footer are repeated in each page; change all three pages together.
- Live site: GitHub Pages from `main` (or `gh-pages`) at https://thiamhq-lang.github.io/grid/
- Keep it accessible: alt text, labelled buttons, visible focus, respect `prefers-reduced-motion`.
