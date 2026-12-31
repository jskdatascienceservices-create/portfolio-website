# Portfolio

A personal portfolio built with Vite, React, Tailwind CSS, GSAP/ScrollTrigger and Lenis. The design uses oversized condensed typography, a near-black/off-white palette and electric-orange accents. All seven existing projects, the original portrait, skill ratings, certification and contact links are retained.

## Run locally

Use Node.js 24 LTS (Node.js 22.12 or newer is required) and npm.

```sh
npm ci
npm run dev
```

Open the local URL printed by Vite. To build and view the production version:

```sh
npm run build
npm run preview
```

The production files are generated in `dist/`. Serve that folder through an HTTP server; do not open the HTML file directly from the filesystem.

## Edit your content

[**src/data/content.js**](src/data/content.js) is the single content source. It includes:

- Name, title, search/social metadata and interface labels.
- Hero text, portrait, location and call to action.
- About statement and facts.
- Journey milestones, captions and images.
- All project descriptions, tags, image pairs and links.
- Skills, original self-assessed proficiency values and certification.
- Email address, social links and footer text.

The entry HTML receives metadata from this file at build time, so social crawlers do not need to execute React to read it. Rebuild after changing content before deploying.

### Replace image placeholders

The portrait is already at [public/portrait.jpg](public/portrait.jpg). Project and journey images not supplied with the original portfolio are explicitly labelled placeholders, not stock images or fabricated screenshots.

1. Add an image to `public/`, for example `public/loomvex-dashboard.webp`.
2. Find the corresponding object in the content file.
3. Replace `src: null` and use a descriptive `label`:

```js
image: {
  src: '/loomvex-dashboard.webp',
  label: 'Loomvex production dashboard showing a shift summary',
},
```

Each project has an `image` and a `hoverImage`. The second image appears on desktop hover or when the preview-switch button is activated by mouse, touch or keyboard. Journey images are separate so you can use different crops.

The existing portrait is rendered in monochrome and colour for the hero reveal. It does not require a second photo. An invalid project/journey image URL falls back to its labelled placeholder.

### Timeline dates

Only the certification date was supplied in the original content. The other milestones use labels such as “Foundation” and “Now” instead of guessed years. Replace their `year` fields with real dates when available.

### Project documents

The four supplied PDFs are served locally from `public/`, with URL-safe filenames. The ABG Motors and Manufacturing workbooks were not provided, so those projects do not have download buttons. To add one, put the actual file in `public/` and update its `links` array:

```js
links: [
  { label: 'View Workbook', href: '/abg-motors-classification.xlsx' },
],
```

The previous single-file site is preserved in [legacy-portfolio.html](legacy-portfolio.html) for reference. It is not the new application entrypoint or a production build output.

## Motion and accessibility

- The short opening percentage counter is an introductory animation, not a network-download measurement. It has a timeout fallback and is skipped for reduced motion.
- The hero's soft circular colour reveal follows a desktop pointer. A button offers a touch/keyboard alternative.
- About words brighten as the section scrolls into view.
- The Journey strip is pinned and horizontally animated on large, sufficiently tall desktop screens. Touch, shorter screens and reduced-motion mode use native horizontal scrolling instead. The strip is keyboard-focusable.
- Project images crossfade and tilt slightly on desktop. Touch and keyboard users can switch previews without tilt.
- The skills marquee has a pause control and pauses when hovered or outside the viewport. Touch and reduced-motion users get a static list.
- The full-screen menu supports keyboard focus containment, Escape to close and focus restoration.
- Animation effects primarily change transforms and opacity. Static image filters and the radial mask are not animated frame by frame.

The contact action opens an email application via `mailto:`. There is no contact-form backend or API key to configure.

## Tests

Install the Chromium browser once:

```sh
npx playwright install chromium
```

Then run:

```sh
npm test
```

The test command builds the production app, starts a temporary preview server on `127.0.0.1:4173` and runs nine checks across desktop, mobile and reduced-motion configurations. It checks content, visible headings, PDF responses, menu keyboard behaviour, anchor navigation, project preview switching, journey access and skills/contact rendering. Port 4173 must be free. The test server shuts down when the test run completes.

Screenshots and traces from failed tests are written to the ignored `test-results/` directory. You can inspect a trace with:

```sh
npx playwright show-trace test-results/<test-folder>/trace.zip
```

## Deploy on Vercel

[vercel.json](vercel.json) already defines the Vite build settings:

| Setting | Value |
| --- | --- |
| Framework | Vite |
| Node.js | 24.x recommended |
| Install command | `npm ci` |
| Build command | `npm run build` |
| Output directory | `dist` |

After reviewing and committing the changes, import the repository into Vercel with the repository root as the project root. No application secrets are required. Deployment publishes the site; nothing in the local build or tests deploys it automatically.

### Canonical URL and social previews

Vercel's production/deployment URL is detected at build time. For a custom domain, set `meta.siteUrl` in the content file to your full HTTPS URL, or provide the `VITE_SITE_URL` build environment variable. Precedence is:

1. `meta.siteUrl`
2. `VITE_SITE_URL`
3. Vercel's production/deployment URL

The configured URL is used for the canonical URL and an absolute social-preview image URL. With no URL configured in a local build, those tags are omitted rather than pointing at localhost. The social image defaults to the supplied portrait; replace `meta.socialImage` with another public image path if desired.

Google Fonts supplies Anton, Inter and JetBrains Mono. System fallback fonts remain available when that service cannot be reached.

This is now a Vite application: the old GitHub Pages workflow of directly publishing source HTML will not build it. Use Vercel's build settings above, or configure another host to serve the generated `dist/` directory.
