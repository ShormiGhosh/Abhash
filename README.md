# Abhash

**Your next step in care. / সেবা পাওয়ার পথে পরের ধাপ।**

A Bangla-first, bilingual static prototype for a connected care journey: confirmed sample intake, suitable-care comparison, portable references, barrier recovery and independent attendance. Version **2.0.0**.

![Abhash care-route interface](frontend-mockup/docs/preview.png)

## View the prototype

On Windows, double-click **start-frontend.cmd**, or run:

```powershell
.\start-frontend.cmd
```

Open the URL printed in the terminal, normally **http://127.0.0.1:3000/**. Python 3 is required. The launcher works from other directories, reuses a healthy preview and skips occupied ports. Keep the terminal open; stop with **Ctrl+C**.

Committed CSS, icons and fonts make viewing independent of npm or runtime CDNs. Use HTTP rather than opening the HTML file directly.

## Explore

- **Home:** choose cough or fever in the teal cover, preview three care steps with changing illustrations and links, then explore the connected sample journey.
- **Screening:** consent, focused questions, confirmation, optional language-understanding example and scripted guidance.
- **Find care:** compare fictional services by eligibility, area, hours, fees and illustrative distance.
- **My Care:** the next action, event history, visit reporting, recovery and optional device saving.
- **Referral:** readable ID, local QR, saveable instructions and a privacy-aware print layout.
- **Staff previews:** assisted sessions, separate attendance/evaluation confirmation, programme cohorts and local directory maintenance.
- **Supporting pages:** scripted help, a paginated medicine reference library, community feedback and privacy information.

The full demonstrations cover **cough and fever**. Dehydration, skin/sensation and child breathing are labeled planned modules. Language choice persists; English is one tap away.

## Prototype boundary

Use fictional details only. Services, names, costs, hours, directory checks, participation and programme outcomes are illustrative. Answers do not run a clinical decision engine. There is no AI service, backend, database, account authentication, booking, SMS, operational referral or real facility verification.

Patient demo summaries stay in the tab by default. Explicit device-saving consent enables local storage for self-use episodes; pharmacy-assisted episodes are excluded. Raw question drafts, chat and file previews remain in memory. Browser storage refusal falls back to memory. A locally created QR reference resolves within its browser; the fixed sample and printed instructions demonstrate portable access without claiming cross-device synchronization.

## Develop the interface

Node.js 24 was used for the development tools. Dependencies are outside the served frontend.

```powershell
npm ci
npm run build:css
```

For CSS editing, run `npm run watch:css` alongside the static launcher. Edit `tools/ui/styles.css`; its committed output is `frontend-mockup/assets/design.css`. Native JavaScript and view templates require no application bundler.

## Verify

```powershell
python tools/check_frontend.py
npm test
git diff --check
```

Browser tests use installed Google Chrome and a temporary localhost server. If Chrome is unavailable, install a supported browser or adjust the local Playwright channel. The suite covers bilingual layouts, care/referral state transitions, no-match and urgent examples, privacy, directory changes, printing and automated accessibility checks.

## Design and provenance

The approved direction is recorded in [DESIGN.md](DESIGN.md); product boundaries are in [PRODUCT.md](PRODUCT.md). The internal master document informed the specification and remains separate from the public frontend and submission artifacts.

The redesign was authored with OpenAI Codex, using the installed Impeccable, daisyUI, Web Design Guidelines and Playwright skills. daisyUI and Tailwind compile the CSS. Lucide supplies local SVG icons; Google Fonts supplies self-hosted Manrope and Noto Sans Bengali. Eight distinct local Storyset Amico SVG scenes support the care journey, with blue/jade accents and unchanged skin tones. A medical pattern at 15% opacity, very light paper grain and illustrated journey stages replace the earlier repeated-image treatment. Storyset is credited in the shared footer; its assets have a separate license. Magic UI's animated-path source was inspected as a reference; no React/Motion component was installed or copied. No new AI-generated raster image or video is used.

See [third-party attribution](frontend-mockup/docs/ATTRIBUTION.md) and [verification](frontend-mockup/docs/VERIFICATION.md). Existing unused healthcare artwork is retained but not loaded by the redesigned pages. The medicine catalogue preserves earlier reference text and is not clinically validated.

No commit, push or deployment is performed by the launcher or checks. Project code remains under the root MIT license; third-party assets retain their licenses.
