# Abhash

<!-- impeccable:product-schema 1 -->

## Platform
web

## Stack
Native HTML and JavaScript modules. Tailwind CSS 4 and daisyUI 5 are development dependencies; committed compiled CSS and local assets are served by the existing Python static launcher.

## Users
People and caregivers in Bangladesh, including Bangla readers, shared-device users and people needing assisted access. Secondary interface users are pharmacy operators, facility staff and programme administrators.

## Product Purpose
Make a care journey understandable from an initial concern to suitable services, a portable reference, barrier recovery and independent attendance. Abhash / আভাস is the confirmed product name. This maintained product document, `DESIGN.md` and `USER_WORKFLOWS.md` define the current frontend; the superseded master PDF was removed at the owner’s request.

## Capabilities and Constraints
This release is an interactive static prototype using fictional scenarios. Cough and fever are complete demonstrations; three other pathways are planned. There is no clinical decision engine, authentication, AI service, live directory, booking, messaging or operational verification. No real health information should be entered. Attendance and evaluation are distinct events. No paid ranking or referral-volume incentives.

## Brand Commitments
Bangla first, equivalent English, guest access, a new blue-and-jade care-route identity. The user approved a working concern selector and an interactive journey connecting intake, suitable care, referral, recovery and attendance. Patient tasks stay compact; staff workspaces use operational layouts.

The supplied `Teal Heart Embrace Icon.png` is the Abhash project logo. Use its unmodified local copy at `frontend-mockup/assets/brand/abhash-logo.png` for identity marks beside the wordmark, in the footer, on referral slips and as the browser icon. Functional route and care icons remain separate from the brand logo.

## Evidence on Hand
The original frontend and the maintained product, design and workflow documents. Directory entries, costs and availability remain synthetic and unverified; they are not connected to live provider records. The original programme workspace and community responses start empty and use only browser activity. The separately requested government role uses an explicitly labelled seeded aggregate dataset for judge walkthroughs. No clinical sign-off, partnership or measured outcome is claimed. Public-facing copy uses service and task language in both Bangla and English, without repeated mockup badges. Necessary clinical, storage and service-verification limits remain at the relevant decisions and in Help. The owner requested removal of all rendered artwork/source credits in both languages, including the Help block. Source provenance and existing license records remain in repository notices and asset metadata; they are not rendered into the product UI. Fixture selectors and one-click answer fillers are absent from public intake; developer URL scenarios remain available for QA.

## Product Principles
Keep the next action clear. Preserve the same episode through replacement referrals. Unknown attendance is not a missed visit. Self-report is not independent confirmation. Shared devices need explicit clearing. Help remains reachable. Basic use requires neither an account nor GPS.

## Telegram access
The homepage includes a Telegram bot entry for access without the Abhash app. Its official destination is configured in `frontend-mockup/site-config.js`. No bot username has been supplied; until then, the entry opens a localized coming-soon Help section with a working website alternative. Do not invent an official handle, send browser health records in a deep link, or claim a live bot integration.


## Role-specific views
The header exposes Patient, Pharmacist, Facility staff and Government choices. Patient Home remains the existing care entry; pharmacist and staff homes are `/pharmacist` and `/staff`, while government reporting is `/government`. Role selection changes navigation and presentation; it does not authenticate or authorize a person. Existing task routes remain available.

Each role home includes a guided judge journey linked to the real task screens. Patient/pharmacist walkthroughs begin with consent and manual answers. Staff Home provides a downloadable seeded QR and a deterministic lookup entry, followed by receiving-facility validation, separate attendance/evaluation, unavailable-service handling and correction history. A scanned seed token and the seed button reach the same lookup; repeated visits do not create duplicate seed records.

Government reporting shows coarse eight-division concern signals on a local Bangladesh silhouette, concern volume and screened-episode share, observation periods, service coverage, referral outcomes and reported barriers. All numbers are seeded walkthrough data, never measured victims, confirmed disease or outbreak detection. Small concern groups and complementary national concern totals are suppressed in UI/export; this display rule is not a real-world anonymity guarantee. No household points, patient identifiers or individual journeys appear. Review flags stay in browser memory and send no alert. The map uses public-domain geometry documented in the repository, with no visible artwork/source credit added to product pages.

## Repository implementation boundary

Only frontend mockups, documentation and frontend build/preview/test tools are permitted. Backend services, databases, schema/migration files, AI inference/training, service credentials and application dependencies are prohibited. Future concepts may be documented in Markdown with explicit unimplemented status. `AGENTS.md` and `tools/check_repository.py` enforce this boundary; historical reference prose cannot authorize an implementation.
