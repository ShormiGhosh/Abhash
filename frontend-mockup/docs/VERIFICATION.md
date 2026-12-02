# Frontend verification

Checked on **3 December 2026** using Microsoft Edge in headless browser sessions.

- All twelve screens rendered in English and Bangla at **1440 px** and **390 px** without horizontal overflow.
- Layout positions and sizes were compared with the approved frontend at both widths. Colours, typography, artwork, card layouts, headers, and footers were preserved. QR patterns change with their encoded static routes; map areas are local previews.
- All five questionnaire paths completed through guidance, care summaries, and referrals. Information-only and urgent-guidance branches were checked separately.
- Referral persistence, facility selection, follow-up, verification, and confirmed-attendance display passed.
- Medicine search and empty results, community feedback, account previews, dashboard filters/actions, language switching, and the assistant drawer passed.
- Uploaded audio preview, scripted chat, pharmacy selection, shared-device session storage, clearing care, and incorrect-PIN handling passed.
- Generated pharmacy QR images were decoded with an independent test decoder. The test decoder is not shipped with the frontend.
- Browser sessions made no application-service submissions or external runtime requests. Static assets loaded successfully without browser exceptions. Feedback also worked with browser storage blocked.
- The Windows launcher was checked from outside the project directory, both when reusing a healthy preview and when starting on an available port. The entry page, JavaScript module, and HTML view returned HTTP 200 with appropriate content types.

Run `python tools/check_frontend.py` from the repository root for repeatable static checks. No application packages or generated build artifacts are required.

This record covers the tested prototype behavior, not every browser, physical camera, microphone permission setting, or medical scenario. Camera QR recognition uses the browser's optional `BarcodeDetector` API. The manual referral-ID form works independently. Maps have no live tiles or travel-routing service. Accounts, guidance, chat, attendance, and workspace figures remain demonstrations.
