# FallAlert

A responsive safety-tech landing page, built with semantic HTML, CSS, JavaScript, and Vite. No production UI framework, remote fonts, stock screenshots, or external runtime assets are required.

## Run locally

Requires Node.js 20.19+ or 22.12+.

```sh
npm ci
npm run dev
```

Vite listens on `0.0.0.0:5173`. Arena preview hosts under `.e2b.app` are allowed.

```sh
npm run build    # Production output in dist/
npm run preview # Serve the production build
```

## What's included

- Sticky, scroll-responsive navigation and a collapsible mobile menu
- Hero dashboard, four alternating feature showcases, three-step timeline, safety section, final CTA, and footer
- Four reusable HTML/CSS app concepts: Home, Devices, History, Settings
- Interactive, keyboard-accessible screen tabs, in-phone navigation, demo switches, severity filters, and sensitivity selector
- Native accessible dialogs for availability, contact, privacy, terms, and pairing explanations
- Inline SVG branding/icons, reduced-motion support, scroll reveals, and responsive device frames
- Honest safety limitations, no invented download links, and no real account, location, sensor, device pairing, or monitoring access

## Important: reference screenshots

**No reference image or mobile screenshots were present in the supplied repository or available attachments.** The phone interfaces are explicitly labeled illustrative concepts based on the written feature descriptions, not the original application's screenshots. Do not describe them as pixel-identical or actual app captures.

When the original screens become available:

1. Add optimized individual screenshots to `public/screens/`.
2. Use them inside the existing `.phone-display` frames in `src/main.js`, with descriptive alternative text and explicit image dimensions.
3. Keep the tab controls, but remove demo controls that are not part of real screenshots.
4. Verify the crop/aspect ratio against the supplied screens and update preview disclosures as appropriate.

Actual app store links, contact details, and finalized application legal policies are also needed before launch. Current dialogs transparently explain their absence. The privacy notice describes this website, not the mobile app.

## Project structure

```text
index.html                 Semantic landing-page sections and metadata
src/main.js                SVG icons, phone rendering, tabs, dialogs, interactions
src/style.css              Design tokens, layouts, app concepts, motion, breakpoints
public/favicon.svg         Original shield-and-phone mark
vite.config.js             Development and preview host configuration
playwright.config.js       Browser smoke-test configuration
tests/landing.spec.js       Functional and responsive regression tests
```

## Browser tests

```sh
npx playwright install chromium
npm test
```

If Chromium is already installed, set `PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH` to its executable. In restricted Linux environments, its required shared libraries must also be available.

The 11 smoke tests cover page load/browser errors, section anchors, six viewport widths (320–1440px), screen tabs, keyboard navigation, preview filters and switches, sensitivity, pairing feedback, all download CTAs, footer dialogs, and the mobile menu.

## Pre-launch checklist

- Replace concept screens with the supplied original screenshots.
- Add real download and contact destinations when published.
- Replace demonstration legal notices with approved application policies.
- Verify claims against actual implemented monitoring and notification behavior.
- Run `npm test` and `npm run build` after changes.
