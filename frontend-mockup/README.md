# Abhash frontend 2.0

Seventeen static hash routes share a Bangla-first blue-and-jade care-route identity. The native browser application uses local assets; no external runtime assets or application-service requests are required.

Eight distinct Storyset care scenes support page headings, guidance, empty states and selected panels. Their accents match the blue-and-jade palette. A medical pattern at 15% opacity, very light paper grain support the content on desktop and phones; the former connected-path backgrounds have been removed. Home includes an illustrated journey with changing scenes and an original connected neighbourhood whose three keyboard-accessible destinations open self-use screening, assisted access and Find Care. Decorative artwork is omitted from referral printing. `illustrations.js` supplies the scene mapping; provenance and separate asset licenses are documented in [the repository attribution record](../docs/ATTRIBUTION.md) and retained in repository notices and embedded asset metadata; source/credit text is not rendered in the UI.

The homepage cover uses a localized pale-teal treatment inspired by the earlier interface. `home-cover.js` owns its concern selector and three pressed-state preview buttons. Choices update the illustration, selected-pathway screening/comparison links and the My Care action. Keyboard activation and live announcements are supported, with reduced motion respected. On phones, concern choices and entry actions precede the artwork and preview.

## Routes

Home `#/`, screening `#/screen`, care `#/care`, service comparison `#/facilities`, scripted help `#/assistant`, medicines `#/medicines`, community `#/community`, workspace entry `#/account`, assisted-access directory `#/pharmacies`, pharmacy workspace `#/pharmacy`, programme `#/dashboard`, referral `#/referral`, facility desk `#/verify` and help/privacy `#/help`.

The programme directory editor is `#/dashboard?tab=directory`. Account login/signup query links remain compatible and open guest and staff workspace choices with local-storage and authentication limits.

## Journey walkthrough

1. On Home choose cough or fever and start a check.
2. Read the privacy and guidance limits, consent, manually answer three questions, and confirm them. QA scenarios are available through URL parameters only.
3. Compare suitable listed services and create a reference.
4. Return to My Care. Open Visit support, choose a barrier, and review the safety-recheck step before choosing an alternative.
5. Replace the reference within the same episode. Earlier references remain in the history.
6. Explore facility confirmation. Attendance and evaluation use separate actions; a duplicate confirmation cannot add another attendance event.
7. Review this tab's programme activity. Counts begin at zero and reflect local journeys; no predefined reference cohort is displayed.

Public pages use direct task language without repeated sample, example or prototype labels in either language. The underlying directory and clinical scenarios remain fixtures; staff and directory actions are local browser records. The owner’s later request removes source/credit blocks from Help as well as the footer; repository source notices and embedded metadata remain intact. The guided intake never clinically interprets an answer. The QR image scanner depends on optional browser support; manual reference entry remains available.

## Local development

Run `start-frontend.cmd` from the repository root to view committed output. Run root-level `npm ci` and `npm run watch:css` to edit the design source in `tools/ui/styles.css`. Do not edit compiled design.css by hand.

`app.js` owns routing and page focus. `core.js` owns translation helpers and synthetic browser state. `pages.js` supplies the shared shell, homepage and information pages. `screening.js`, `places.js` and `care.js` implement the connected journey. `browse.js` implements libraries and staff previews. `media.js` manages temporary local previews and optional QR image recognition. `qr-code.js` retains local QR generation.

The original repeated state templates have become small route templates, with shared native renderers and explicit fixtures. Patient-entered text is escaped. State keys are versioned; earlier demo copies are not silently upgraded into confirmations.

See the root README, attribution and verification record for boundaries, commands and checks.

## Telegram button

`site-config.js` owns the public Telegram bot destination. Set `telegramBotUrl` to the official `https://t.me/<bot_username>` address once supplied; never include a bot token in browser code. Until then the homepage button opens Help → Telegram, explaining that bot access is coming soon and offering the existing website flow. Configured links open separately and carry no browser records.


## Role homes and judge walkthroughs

The shared header switches between Patient (`#/`), Pharmacist (`#/pharmacist`), Facility staff (`#/staff`) and Government (`#/government`). Each has its own navigation and a guided journey linking to the corresponding task screens. These are frontend views, not authenticated roles.

Staff Home can download a seeded PNG QR. Its opaque seed marker works through manual entry or QR-image scanning when supported. The receiving facility must match. Attendance, evaluation, unavailability and corrections remain separate events; the deterministic seed button uses the same lookup. Government tabs show explicitly seeded grouped concern signals, coverage and outcomes; the map, comparison table and protected CSV update with filters. No patient records appear in that view. Natural Earth provenance is recorded in `assets/map-NOTICE.md`, without source text in the rendered UI.

## Repository boundary and documentation

[Root README](../README.md) contains setup, screenshots, current architecture and documentation-only future concepts. [User workflows](../USER_WORKFLOWS.md) provide the complete click-by-click guide. [Frontend-only audit](../docs/FRONTEND_ONLY_AUDIT.md) records the prohibited implementation boundary. Only this folder is served; documentation and retired artwork live outside it. The canonical logo is `assets/brand/abhash-logo.png`. Backend, database and AI code are prohibited, including optional integrations.
