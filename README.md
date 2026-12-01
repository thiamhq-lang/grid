# Nabeela Mohamed — Portfolio

Portfolio website for Nabeela Mohamed, digital designer based in Gothenburg.
Designed in Figma and built with plain HTML, CSS and JavaScript (no framework, no build step).

**Live site:** https://thiamhq-lang.github.io/grid/
**Design file:** [Figma › Portfolio - Nabeela](https://www.figma.com/design/dxjd7ioEeHb3gU9r0Wq4tH/Portfolio-Nabeela) — page **Ready design › Website**

## Run it

```bash
python3 -m http.server 8000
# then open http://localhost:8000
```

## From Figma to code

Every section of the page is a component in **Design Foundations › Website blocks**, with a `Breakpoint` variant for desktop (1440) and mobile (375).

| Figma component | Code |
|---|---|
| Site / Nav | `.nav` (phone: Menu button + full-screen menu) |
| Site / Hero | `.hero`, `.name` (letters rise in, live Gothenburg clock) |
| Site / Ticker | `.ticker` |
| Site / Selected Work + Project Card | `.work`, `.card` (Verge links to its case page) |
| Site / Process | `.process`, `.steps` (4 × `.span-3`) |
| Site / More Work + Slider Card + Slider controls | `.more`, `.slider`, `#arrow_back`, `#arrow_forward` |
| Site / About | `.about` |
| Site / Contact + Link Row | `.contact`, `.rows` |
| Website - Verge case (desktop/mobile) | `work/verge.html`: `.case-hero`, `.cover`, `.facts`, `.slider.screens`, `.tbl` |

The CSS custom properties at the top of `css/styles.css` mirror the Figma variables (Color and Responsive collections), and the type matches the `Site/*` text styles.

## Design

- **Colours:** off-white `#F6F4F0` and black `#111111`, with small accents: dark red `#6E1414` (full stops, ’26) and dark green `#1E3A2F` (section labels). Placeholders in stone `#D3D1CC`, slate `#C9C5BE`, chalk `#E8E5DF`.
- **Type:** Satoshi (headings, loaded from Fontshare) and DM Mono (everything else, bundled in `fonts/`).
- **Grid:** 12 columns, 32px margins and gaps on desktop; 6 columns, 16px on phones (breakpoint 768px).

## Grid

- Every section sits on one 12-column grid (6 on phones): `.wrap` for the margins, `.grid` for the columns, `.span-*` for placement. The About lists use `subgrid`, so they land on the same columns.
- Sliders size their cards from the same column math (`--cols`, `--gap`).
- **Press G** (or open a page with `?grid`) to show the columns on top of the page, like the layout grid in Figma.

## Behaviour (from the Figma annotations)

- Slider cards are 4 of 12 columns on desktop and 4 of 6 on phones. The arrows move one card at a time, snap to the grid and grey out at the ends. Arrow keys work when the slider has focus.
- On phones the arrows are hidden: swipe, or tap the far left or right of the slider to move one card.
- Reduced motion is respected.

## Adding work

The project blocks are colour placeholders. To add a project:

1. Put the image in `images/originals/` and run `python3 scripts/build-images.py` (needs Pillow).
2. In `index.html`, replace the `<div class="media …">` in a card with a `<picture>` using the generated files, and change the project name and category.

## Still to do

- Paste the Verge cover and screens into the Figma placeholders (images can't be copied between Figma files automatically).
- Images and names for the other three projects.
- A portrait photo and real experience in About.
- Real email, LinkedIn and Instagram links.
