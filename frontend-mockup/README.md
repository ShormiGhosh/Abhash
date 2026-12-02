# Abhash frontend mockup

Abhash is a static, bilingual UI prototype. Its layouts, colours, typography, illustrations, and responsive styling preserve the approved frontend design. Browser JavaScript controls navigation and the demonstration flows.

On Windows, double-click `start-frontend.cmd` in the repository root, or run:

```powershell
cd D:\Abhash
.\start-frontend.cmd
```

Open the URL printed in the terminal, normally **http://127.0.0.1:3000/**. Keep that window open. Stop the preview with **Ctrl+C**. The launcher uses an absolute frontend path, reuses a healthy preview, and skips occupied ports. Python 3 serves the static files; the application has no server implementation, package installation, build step, database, or AI integration. Opening `index.html` directly is insufficient because modules and view templates require HTTP.

The twelve screens are Home, Screening, My care, Assistant, Medicines, Community, Account, Pharmacy directory, Pharmacy workspace, Public health, Referral, and Verification. Navigation uses `#/…` routes, which also work on static hosting under a repository subdirectory.

## Demo interactions

- Complete any of the five questionnaires, preview optional audio, save guidance, and create a local referral.
- Reopen a care summary, choose a listed facility, explore follow-up support, and preview attendance verification using PIN **1234**.
- Search the medicine cards, switch languages, submit local feedback, and explore the workspace counters.
- Try account forms with fictional details. They create no account and clear the entered credentials.
- The assistant gives a fixed demonstration response. Attachments and recordings stay in memory and are released when leaving the screen.

Self-use summaries and aggregate demo counters use this browser's storage. Pharmacy care summaries use the current tab's session storage. Question answers and audio are never persisted. Use fictional details. Verification changes only the local prototype, and it is not staff authentication.

Map areas are static previews with selectable division and facility lists; there are no live map tiles or routing requests. Directions and medicine-source links open external pages only when clicked. QR generation runs locally. Camera/image scanning requires browser support for `BarcodeDetector`; manual referral-ID entry remains available. A long hosting URL may use a reference ID in the QR instead of a link.

## Files

| File or folder | Purpose |
| --- | --- |
| `index.html`, `app.js` | Entry point, shared shell, and navigation |
| `core.js` | Translations, local state, and static view loading |
| `screening.js`, `care.js` | Questionnaire and care-journey interactions |
| `browse.js` | Search, feedback, forms, and dashboard interactions |
| `media.js`, `qr-code.js` | Browser media controls and QR images |
| `content.js`, `places.js` | Presentation labels and listed-place helpers |
| `views/` | HTML layouts and their visible interaction states |
| `assets/`, `healthcare/`, `favicon.svg` | Styling and visual assets |
| `docs/preview.png` | Frontend preview image |

The health text and figures demonstrate interface states. This prototype is not a clinically validated medical service.

Release: **1.0.0 · 3 December 2026**. Project licensing is in the repository's `LICENSE` file.
