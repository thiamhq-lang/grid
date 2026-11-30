# Nabeela Mohamed — Portfolio

Portfolio website for Nabeela Mohamed, digital designer studying at Yrgo in Gothenburg.
Designed in Figma and built with plain HTML, CSS and JavaScript (no framework, no build step).

**Live site:** https://thiamhq-lang.github.io/grid/
**Design file:** [Figma › Portfolio - Nabeela](https://www.figma.com/design/dxjd7ioEeHb3gU9r0Wq4tH/Portfolio-Nabeela)

## Run it

Open `index.html` in a browser, or run a local server from the project folder:

```bash
python3 -m http.server 8000
# then open http://localhost:8000
```

## Pages

| Page | File |
|---|---|
| Home: wordmark, featured work, work list, process slider, about, contact | `index.html` |
| Case study 01 — Portfolio system | `work/portfolio-system.html` |
| Case study 02 — Layout studies | `work/layout-studies.html` |

Projects 03 and 04 are empty slots (dark green and dark red blocks) waiting for new work.

## Where the design comes from (Figma)

- **Moodboard › Layout:** the overall look: a huge lowercase word, small uppercase mono text, a numbered work list and colour blocks.
- **Moodboard › Typography I'll use:** Satoshi for headings, DM Mono for everything else.
- **Moodboard › Colours:** black `#111111`, off-white `#F6F4F0`, dark green `#1E3A2F`, dark red `#6E1414`.
- **Design Foundations:** 12/6-column grid, margins, gaps and text sizes (Responsive variables), the Gallery Slider and Link Footer components, and the slider annotations.

## Features

- **Responsive 12 / 6-column grid.** 12 columns with 32px margins and gaps on desktop, 6 columns with 16px on phones (breakpoint at 768px).
- **Design tokens from Figma.** The CSS custom properties at the top of `css/styles.css` mirror the Figma variables, so desktop and mobile switch the same way the `Breakpoint` mode does in Figma.
- **Wordmark that fits the screen.** "portfolio" is scaled with a few lines of JavaScript so it always fills the grid width, whatever the screen size.
- **Process slider.** Cards are 5 of 12 columns (4 of 6 on phones) and snap to the grid. The ← → buttons move one card at a time and grey out at the ends, as described in the Figma annotations. On phones you swipe, or tap the far left or right of the slider. Arrow keys work when the slider has focus.
- **Case studies.** Client, Year, Service and Tools for each project, then the brief, process and outcome with images.
- **Responsive images.** WebP with a JPEG fallback in several widths (`<picture>` + `srcset` + `sizes`). Images below the first screen are lazy-loaded and every image has its size set to avoid layout jumps.
- **Accessibility.** Skip link, landmarks, visible focus, alt text, labelled buttons, a phone menu that closes with Escape, and reduced motion respected.

## Project structure

```
index.html              Home page
work/*.html             Case study pages
css/styles.css          Design tokens + layout + components
js/main.js              Wordmark fit, slider, phone menu, local time, fade-in
images/originals/       Full-size images (screens from the Figma file)
images/*.webp|jpg       Generated web sizes (don't edit by hand)
scripts/build-images.py Makes the web sizes from the originals
favicon.svg             Tab icon
```

## Adding a project

1. Put the images in `images/originals/` (JPEG or PNG) and run `python3 scripts/build-images.py` (needs Pillow).
2. Copy `work/layout-studies.html` to a new file in `work/` and change the text and images.
3. On `index.html`, turn one of the "Coming soon" rows in the work list into a link, and swap its colour block for an image.

## Still to do

- Real email, LinkedIn and Instagram links in the footer (placeholders for now).
- A portrait photo and real experience in the About section.
- Projects 03 and 04.
