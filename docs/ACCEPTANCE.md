# PRD acceptance verification

Verified locally on 8 September 2026 against the PDF PRD and supplemental `.md`. The production build is served through Vite preview, separately from the development server.

| ID    | Result                               | Evidence                                                                                                                                                                                                                                        |
| ----- | ------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| AC-01 | Pass                                 | Six main navigation targets plus the owner-requested research archive. Anchors tested at 1440, 1024, 768, 390 and 320 px.                                                                                                                       |
| AC-02 | Pass                                 | Four exact PRD color tokens in `src/styles.css`; original screenshot colors preserved.                                                                                                                                                          |
| AC-03 | Pass                                 | Icon-only GitHub/LinkedIn/Instagram links with accessible names and PRD URLs. External link attributes verified in browser.                                                                                                                     |
| AC-04 | Updated                              | Seventeen owner-provided achievements, finalist results and training entries, each with certificate evidence, ordered newest to oldest with responsive category filters. JOINTS is recorded as Juara Harapan. AI Ready ASEAN is excluded per the owner's instruction. |
| AC-05 | Pass                                 | Original ten repositories plus four verified additions; WARU separately attributed as R&D. FABRIX AI retains its team R&D assistant role. UNJ spotlight uses the owner's R&D attribution and the supplied proposal. SIGETA remains one project. |
| AC-06 | Pass                                 | Five screen widths tested, no horizontal overflow. Mobile opening/closing, Escape, focus behavior and all project filters work.                                                                                                                 |
| AC-07 | Pass                                 | No invented dates, deployments, statistics, testimonials or lorem ipsum. IOTERA, GWS and KasirKita have clearly labeled repository previews.                                                                                                    |
| AC-08 | Pass                                 | Concise full-name title and description; index/follow directives; canonical; complete Open Graph and Twitter previews; favicon; robots; image-aware sitemap; and linked WebSite, ProfilePage and Person JSON-LD.                                |
| AC-09 | Pass locally                         | `npm run build` succeeds. Production browser tests report no page errors, console errors or failed local asset responses at all five widths.                                                                                                    |
| AC-10 | Implemented; visual review available | Desktop/mobile screenshots reviewed: large editorial typography, asymmetric portrait composition, restrained borders, varied section layouts and exact neutral palette. Final aesthetic approval remains the owner's judgment.                  |

## Functional and accessibility checks

`scripts/verify.mjs` tests all five widths against the production preview. Project filters (ALL, WEB, IoT, AI, R&D), achievement filters, collection expansion, archive categories, search and empty-state recovery pass. The research, certificate and full/short CV dialogs open, show the expected previews and links, close with Escape and restore focus. All seventeen research PDFs and both CVs return HTTP 200, PDF content types and valid PDF signatures; the research files also match their recorded byte counts. Certificate Drive URLs use their `/preview` paths in the iframe. Research cover thumbnails, six navigation targets, mobile keyboard controls, project images, mail links, external-link attributes and structured data pass. Automated axe WCAG A/AA checks pass, including the visible-label/accessibility-name rule. Automated checks supplement visual and keyboard review; they are not a formal accessibility certification.

The archive has twenty-five resources: seventeen original documents and eight GitHub dataset/model/firmware links. Dataset categories distinguish synthetic data, archive files and a header-only CSV schema. The SOFIA Smart Office KTI is the 20-page owner-supplied PDF in `files/SOFIA KTI.pdf`, also published as `public/documents/sofia-office.pdf`. Achievement dates and results in the current portfolio follow the owner's latest supplied list. Instagram access limitations and LinkedIn evidence are recorded in `CONTENT_SOURCES.md`.

Production screenshot evidence and machine-readable results are in `.work/verification/` (ignored generated files). Run `npm run test:e2e` with `TEST_URL` pointing to the preview URL to reproduce them.

## Performance

The expanded site's mobile Lighthouse report records Performance **93**, Accessibility **100**, Best Practices **100** and SEO **100**. First Contentful Paint: 2.1 s; Largest Contentful Paint: 2.6 s; Total Blocking Time: 100 ms; Cumulative Layout Shift: **0.057** (font loading). The report is `.work/lighthouse-research.json`, with no audit runtime error. The CLI exited with a Windows `EPERM` while cleaning up its temporary Chrome profile after writing the report; it is not recorded as a clean CLI exit.

Scores are local laboratory measurements, not measurements of the public production host. Timings vary between machines and runs. PDFs are loaded on demand; their full contents are not part of the initial page transfer.

## Publishing status

Published from `origin/main`. The public site at [portofolio-kenzie-pearl.vercel.app](https://portofolio-kenzie-pearl.vercel.app/) returned HTTP 200 with the exact locally built JavaScript bundle. The public UNJ proposal returned HTTP 200 with `application/pdf`.

The complete browser verification script also passed against this public host at 1440 and 390 px: navigation, project/archive filters, search, PDF viewer, all nine PDF responses, image loading, structured data and axe accessibility checks, with no recorded browser errors. This completes the hosted-deployment verification item. The five-width local checks and mobile Lighthouse results above remain separately identified as local measurements.

Do not fill the remaining unknown award years or add live demos for IOTERA, GWS or KasirKita without new source evidence.
