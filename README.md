# ahdirmai.cv

Ridha Fahmi Junaidi’s portfolio uses Next.js, TypeScript, Three.js and self-hosted fonts. The site renders the profile and nine case studies on the server. A client-side viewer adds interactive product models when supported.

## Run locally

Use Node.js 24 or later for the full set of development scripts. The site needs no API keys or environment files.

```sh
npm ci
npm run dev -- --hostname 127.0.0.1
```

Open [the portfolio](http://127.0.0.1:3000). To check the production build, run `npm run lint`, `npm run build`, then `npm start -- --hostname 127.0.0.1 --port 3007`.

## Case studies

- [TATAP](src/content/work/tatap/README.md) covers school attendance, gate events and early warnings. The kiosk model simulates a scan without accessing the camera.
- [UGC Lock](src/content/work/ugc-lock/README.md) follows a sample download from the creator editor to the attribution report. Its 3D padlock opens on scroll.

The new screenshots use synthetic records in isolated local copies. Each README includes five screenshots or links to them. The web pages keep the other seven projects at their existing addresses.

## Navigation and themes

The header follows the device color scheme until the visitor changes it. The chosen theme is saved under `portfolio-theme` in local storage. Product screenshots retain their original colors.

Each case study has three linked sections. On a wide display, the screenshot changes as the reader scrolls. Small screens and reduced motion show each screenshot beside its explanation in document order. Open the gallery to zoom, swipe or step through the images with the arrow keys. Escape closes it.

## Update the portfolio

- Update identity, jobs, project descriptions and screenshot references in `src/data/site.ts`. Keep the project slugs stable to preserve existing links.
- Source notes in Indonesian remain in `src/content/work`. The public English case studies are curated separately.
- Put screenshots in `public/work/<slug>` and record their intrinsic dimensions in `public/work/sizes.json`.
- Edit the original Three.js meshes in `src/objects`. The studio module handles framing and lighting. The viewer in `src/components/ObjectView.tsx` handles scroll, drag, keyboard controls and fallbacks. The grid shares a renderer across the visible cards in `src/objects/gallery.ts`.
- The wordmark and banner in `public/brand` are the owner's original PNGs. The header selects the symbol and lettering from the vertical logo. The banner appears on the computer screen, in the footer and in social previews. The artwork reads **ahdirmai.id**. Canonical URLs use **ahdirmai.cv**.

## Browser checks and assets

Install Chromium for Playwright if it is missing.

```sh
npx playwright install chromium
PORTFOLIO_URL=http://127.0.0.1:3007 npm test
```

The browser test checks navigation, the brand screen, the three gallery views, light and dark mode persistence, all nine scroll animations and model controls, the screenshot viewer, keyboard rotation, responsive layouts, motion and data preferences, WebGL fallback and automated accessibility rules. The default test URL is http://127.0.0.1:3000.

Run `npm run posters` after changing the models. This renders static WebP files from local geometry in headless Chromium. Use `npm run posters -- printer` for one object. With the site running, `npm run preview` refreshes the alternative homepage preview in `public/og.png`. Generated images are committed so a regular build requires no browser.

See [the UX audit](AUDIT.md) and [design notes](DESIGN.md).
