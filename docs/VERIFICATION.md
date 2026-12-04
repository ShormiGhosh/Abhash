# Current Abhash verification

Verified on **4 December 2026** after repository organization. This record describes the current frontend. Earlier incremental reviews are preserved in [the historical verification record](reference/VERIFICATION-HISTORY.md); their intermediate artwork, credit placement and file locations are superseded.

## Completed checks

| Check | Result and scope |
|---|---|
| Whole-repository boundary | `npm run check` passes the owned-source/dependency/import/transport inventory and current documentation links, followed by served-frontend validation. Exclusions and detection limits are in [FRONTEND_ONLY_AUDIT.md](FRONTEND_ONLY_AUDIT.md). |
| Served files | **63 frontend files, 17 screens**. Local modules/assets, current branding and required view templates pass. Retired/documentation files live outside the served frontend; the unused favicon, empty shell template and comment-only stylesheet remain removed. |
| Policy regression suite | **17 tests pass**. Temporary negative fixtures verify rejection of prohibited implementations and misplaced source, including standard-library database use, arbitrary shell tools, nested vendor-folder hiding and broken workflow heading links. The README must embed every manifest screenshot exactly once; a link to the separate gallery does not satisfy this check. |
| Browser suite after cleanup | **28 unique checks verified** using Google Chrome via Playwright. The full run passed 26; the shared-session and accessibility checks reached their 60/90-second time limits. Both passed on targeted rerun (12.3s and 22.3s). This is a full run plus a targeted rerun, not a single 28/28 passing run. |
| Bilingual route matrix | The browser suite opens **20 route/tab states × two languages × two widths = 80 cases**, checking rendering, page titles, horizontal overflow and external runtime requests. |
| Webpage screenshots | **22 actual browser captures** cover all 17 screens, government tabs, manual intake and Bangla desktop/phone views. Image loading, horizontal overflow, page exceptions and runtime request origin/method are checked. See [the gallery](SCREENSHOTS.md) and [manifest](screenshots/manifest.json). |
| Diagrams | **Six Mermaid diagrams parse and render**: the main care flow, current architecture, UML sequence, UML class view, future documentation-only concepts and the recovery activity flow. |
| Static-preview boundary | Eight targeted probes pass: GET/HEAD delivery; POST returns **501**; a nonexistent API, deleted PDF, repository-only documentation and retired public asset paths return **404**. The served canonical logo hash matches the preserved PNG. |
| Archive preservation | All **15 archived artwork files** match their original contents: PNG bytes unchanged, SVG contents unchanged after Git newline normalization. |
| Build and patch checks | The Tailwind/daisyUI stylesheet build succeeds. `git diff --check` passes after documentation updates. |

## Browser behavior covered

- Consent, manual answers and confirmation for cough/fever, with explicitly selected scripted urgent/no-match/unavailable states. No medical inference is established.
- Service eligibility filters, comparison, reference creation, downloads, print privacy and recovery that retains the same episode through a replaced reference.
- Separate self-report, attendance and evaluation, duplicate prevention, facility mismatch, correction history and unavailable-service handling.
- Four role homes and guides in both languages; patient guides do not silently pick another role's seeded record.
- Downloadable seeded QR and its deterministic lookup. File-scan behavior uses a detector stub; optional native QR recognition is not assumed.
- Government concern/period/metric changes, keyboard map selection and readable division buttons, selected details, suppression, CSV export, coverage and outcome denominators.
- Device-saving consent, exclusion of assisted journeys from the personal saved copy, storage refusal, confirmed deletion, safe text escaping and feedback migration.
- Guided-help topics, medicine pagination, local directory edits, Telegram coming-soon fallback and safe configured-link behavior.
- Selected axe WCAG A/AA checks, keyboard dialogs/navigation, reduced motion, Bangla default, language persistence and readable printing.

Screenshots were visually reviewed as a complete gallery, with individual review of role entry, reporting, care/reference and mobile states. Government and facility-lookup captures use taller desktop viewports so the map and opened record are visible rather than cut off at a normal fold. Mermaid rendering exposed a sequence-label syntax issue; it was corrected before all six diagrams passed.

## Reproduce

```text
npm ci
npm run check
npm run test:policy
npm run build:css
npm test
```

Start the local static preview separately, then run `npm run screenshots -- --base-url http://127.0.0.1:3000/`, substituting its printed port. Screenshot and test tooling uses installed Google Chrome. Local raw review output and reports are ignored under `.artifacts/`, `test-results/` and `playwright-report/`; committed screenshots and their manifest are under `docs/screenshots/`.

## Limits

Passing these checks does not certify medical accuracy, production security, full accessibility or every browser/assistive technology. There is no backend, database, authentication, live directory, operational verification, AI inference, real bot, messaging or cross-device record transfer. Role choices are not access controls; browser storage is not encryption. Government data is a separate seeded fixture and is never a real case count or measured surveillance result.

Source/asset provenance is retained in [ATTRIBUTION.md](ATTRIBUTION.md) and active asset notices. Public source-credit blocks remain absent from the product UI. The master PDF and duplicate root logo are removed; archived documents/artwork remain outside the served website.
