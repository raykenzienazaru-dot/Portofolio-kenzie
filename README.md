# Raykenzie Portfolio 2026

An editorial portfolio for Raykenzie Nazaru Fathurrahmansyah, built with React, Vite and Tailwind CSS. Includes fourteen R&D-driven GitHub projects, a clearly attributed WARU collaboration, an EduInsight AI / UNJ UI/UX spotlight, seventeen achievement and certificate entries, twenty-five research resources, and full and short CV PDFs with in-page preview and download.

## Source of truth

1. [Original PDF PRD](docs/PRD_Portfolio_Raykenzie_Nazaru_Fathurrahmansyah.pdf) takes priority.
2. [Original detailed brief](.md) supplements the PRD.
3. [Content sources and accuracy decisions](docs/CONTENT_SOURCES.md) record repository evidence and unavailable information.
4. [Search visibility notes](docs/SEO.md) record implemented metadata and the remaining Google Search Console step.

Do not invent dates, project roles, proficiency ratings, deployments or metrics. Repository ownership does not imply sole authorship. Unknown achievement years are omitted intentionally.

## Local development

Use Node.js 22.12+ or Node.js 24 LTS and npm.

```sh
npm ci
npm run dev
```

Open the URL printed by Vite (normally http://127.0.0.1:5173).

```sh
npm run build
npm run preview
```

The production site is generated in `dist/`. No backend, accounts, API credentials or environment variables are needed. Project filtering uses local data; external project services are contacted only when a visitor follows a link. Contact uses `mailto:`.

## Structure

```text
src/
  components/       Navigation, sections and reusable display components
  data/             Profile, projects, achievements, skills and research resources
  App.jsx           Page composition
  main.jsx          React entry and self-hosted font imports
  styles.css        Tailwind theme and responsive editorial styles
  research.css      Research archive, document viewer and refined interactions
public/
  images/           Optimized portrait and real project screenshots
  documents/        Seventeen research PDFs and two CV PDFs
  favicon.svg       RZN favicon
  og-image.png      Social sharing image
  robots.txt
  sitemap.xml
scripts/
  verify.mjs        Browser interaction and accessibility verification
  create-og.mjs     Rebuild the original typographic sharing image
docs/               PRD, source notes and acceptance checklist
```

The original `images/`, `files/`, `.md`, `Foto.jpeg` and UNJ proposal remain available as source material. Production assets live in `public/`. PDF files are requested when opened or downloaded; only their small cover thumbnails load in the archive. The old standalone CSS/JavaScript application has been replaced.

## Editing content

- Update `src/data/projects.js` for project descriptions, technology tags, screenshots and verified links. An absent image produces an explicitly labeled repository preview, including if an image fails to load.
- Update `src/data/achievements.js` only with owner-verified results, categories, dates and certificate URLs. Certificate links open an in-page preview with a Google Drive fallback.
- Update `src/data/research.js` for document metadata and repository resources. Keep original PDF page counts and sizes accurate; distinguish synthetic data, model artifacts and header-only templates.
- Update `src/data/profile.js` for portrait and contact details. Social icons include accessible labels and safe external-link attributes.
- Add optimized WebP thumbnails to `public/images/projects/`; do not fabricate application screenshots.
- Fonts are locally bundled Bebas Neue and Inter. The core palette is exactly Smoky Black `#11120D`, Olive Drab `#565449`, Bone `#D8CFBC`, Floral White `#FFFBF4`. Real project screenshots retain their original colors.
- Framer Motion supplies subtle collection reveals and a sliding filter underline. Both honor reduced-motion preferences. [Design references](docs/DESIGN_REFERENCES.md) document the 21st.dev interaction references and independent implementation.

## Verification

With a development or production preview server running:

```sh
npx playwright install chromium
npm run test:e2e
```

The test visits desktop, tablet and mobile sizes (1440, 1024, 768, 390 and 320 pixels), navigates all sections, checks mobile keyboard controls, exercises project/archive and achievement filters, searches the research archive, opens and closes the research and both CV PDF viewers with focus restoration, verifies all seventeen research PDFs and both CV responses, checks image loading and external-link attributes, validates Person schema and runs axe WCAG A/AA checks. Screenshots and results are saved to the ignored `.work/verification/` directory.

Override `TEST_URL` to test a production preview or public host and `TEST_WIDTHS` with comma-separated widths for focused verification. See [acceptance status](docs/ACCEPTANCE.md) for the recorded local and hosted results.

## Deployment

The primary site is deployed by Cloudflare Workers Builds from this repository. Build command: `npm run build`; deploy command: `npx wrangler deploy`. `wrangler.jsonc` publishes `dist/` to the existing `portofolio-kenzie` Worker. HTML handling is disabled to serve Google's verification file at its exact `.html` URL; `public/_redirects` internally maps `/` to `/index.html`. Unknown paths return 404. Vercel configuration remains available for the secondary deployment.

Canonical, Open Graph and sitemap URLs use the primary domain confirmed by the owner: `https://portofolio-kenzie.raykenzienazaru.workers.dev/`. If the final domain changes, update `index.html`, `public/robots.txt`, `public/sitemap.xml` and the canonical assertion in `scripts/verify.mjs` together. Regenerate the sharing image with `node scripts/create-og.mjs` after changing its copy.

After publishing, verify the public page, mobile navigation, project filters, image loading, favicon, Open Graph image, robots and sitemap. Local verification does not establish that the redesigned version is live.
