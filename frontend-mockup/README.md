# Abhash frontend 2.0

Fourteen static hash routes share a Bangla-first blue-and-jade care-route identity. The native browser application uses local assets; no external runtime assets or application-service requests are required.

Eight distinct Storyset care scenes support page headings, guidance, empty states and selected panels. Their accents match the blue-and-jade palette. A medical pattern at 15% opacity, very light paper grain support the content on desktop and phones; the former connected-path backgrounds have been removed. Home includes an illustrated journey with changing scenes and an original connected neighbourhood whose three keyboard-accessible destinations open self-use screening, assisted access and Find Care. Decorative artwork is omitted from referral printing. `illustrations.js` supplies the scene mapping; provenance and separate asset licenses are documented in `docs/ATTRIBUTION.md` and credited in Help → About & credits, linked from every footer.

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
7. Review this tab's programme activity. Counts begin at zero and reflect local journeys; the master document's 100-episode reference cohort is not displayed.

Public pages use direct task language without repeated sample, example or prototype labels in either language. The underlying directory and clinical scenarios remain fixtures; staff and directory actions are local browser records. Credits have moved from the footer to Help, retaining their links and source notices. The guided intake never clinically interprets an answer. The QR image scanner depends on optional browser support; manual reference entry remains available.

## Local development

Run `start-frontend.cmd` from the repository root to view committed output. Run root-level `npm ci` and `npm run watch:css` to edit the design source in `tools/ui/styles.css`. Do not edit compiled design.css by hand.

`app.js` owns routing and page focus. `core.js` owns translation helpers and synthetic browser state. `pages.js` supplies the shared shell, homepage and information pages. `screening.js`, `places.js` and `care.js` implement the connected journey. `browse.js` implements libraries and staff previews. `media.js` manages temporary local previews and optional QR image recognition. `qr-code.js` retains local QR generation.

The original repeated state templates have become small route templates, with shared native renderers and explicit fixtures. Patient-entered text is escaped. State keys are versioned; earlier demo copies are not silently upgraded into confirmations.

See the root README, attribution and verification record for boundaries, commands and checks.
