# Project notes for Claude

Portfolio website for Nabeela Mohamed (digital design student, Yrgo). Plain HTML/CSS/JS, no framework, no build step.

## Source of truth: Figma
- File: https://www.figma.com/design/dxjd7ioEeHb3gU9r0Wq4tH/Portfolio-Nabeela
- The page: **Ready design › Website** (Website - desktop 1440, Website - mobile 375).
- Components: **Design Foundations › Website blocks** (Site / Nav, Hero, Selected Work, More Work, About, Contact,
  plus Project Card, Slider Card, Link Row). Each has `Breakpoint=desktop|mobile` variants.
- Look and feel comes from the **Moodboard** page (colours, typography, layout sketches, portfolio inspo).
- Always read the Figma **annotations** (Dev Mode, tag "Interaction") for behaviour.
- Make a plan before building. Keep one topic per chat.

## Design rules
- No numbering of sections or projects (no 01, 02…). Labels look like `( About )`.
- Selected work uses colour-block placeholders until real images are added.

## Design tokens (mirror the Figma variables)
- Colours: off-white `#F6F4F0` background, black `#111111` text, secondary text 62% black, borders 18% black.
  Placeholders: stone `#D3D1CC`, slate `#C9C5BE`, chalk `#E8E5DF`.
  Accents, kept small: dark red `#6E1414` for the full stops, ’26 and the ticker stars; dark green `#1E3A2F` for the
  ( section ) labels, the ticker text, case subtitles, the "View case" underline, link arrows on hover, focus outlines.
  Hover labels: "View case" on Verge is see-through glass (`--glass` + blur), "Coming soon" on placeholders is solid off-white with green text.
  Everything sits on off-white (no black or coloured sections). Placeholders stay grey. No big red or green blocks.
- Breakpoint: desktop ≥ 768px (12 cols, margin 32, gap 32, gap-lg 80, section 120);
  mobile < 768px (6 cols, margin 16, gap 16, gap-lg 40, section 72).
- Hero: "digital designer." (Site/Hero) with the name under it in Site/Subheading. Don't make the name itself huge.
- Keep the scale moderate: Nabeela found full-width type and 128px headings too big.
- Text styles (`Site/*`): Hero 176/64, Display 112/56, Heading 96/48, Statement 36/22, Subheading 24/20,
  Link L 32/24, Label 13/12 uppercase. Headings Satoshi Black/Bold, everything else DM Mono.
  Sizes come from the type/hero, type/display, site/heading, type/statement, site/subheading, site/link-l variables.
- Project blocks 420 high on desktop; slider cards 4 of 12 columns (4 of 6 on phones).
  (In Figma the Site styles use Inter as a stand-in until Satoshi is switched on.)

## Conventions
- All tokens live at the top of `css/styles.css`. Use them, never hard-code colours or sizes.
- Grid placement uses the same column spans as the Figma components (`.span-3/4/5/7/8`). The About lists use `subgrid`.
  Press G (or `?grid`) for a column overlay. In Figma, the page frames' layout grids are bound to grid/margin and grid/gap.
- Images: put originals in `images/originals/`, run `python3 scripts/build-images.py`, use `<picture>` with WebP + JPEG `srcset`. Lazy-load anything below the first screen.
- Slider controls: `#arrow_back` / `#arrow_forward`, one card per step, disabled at the ends, hidden on phones.
  On phones, tapping the outer 25% left/right of the slider moves one card.
- Live site: GitHub Pages from `main` (or `gh-pages`) at https://thiamhq-lang.github.io/grid/
- Keep it accessible: alt text, labelled buttons, visible focus, respect `prefers-reduced-motion`.
