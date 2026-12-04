# Abhash: current frontend architecture

This describes the shipped browser mockup. It does not authorize backend, database or AI code. [The root README](../README.md) includes the nontechnical journey, generalized architecture, UML sequence/class diagrams and explicitly unimplemented future concepts. [AGENTS.md](../AGENTS.md) defines the mandatory boundary.

## Runtime layers

| Layer | Location | Responsibility |
|---|---|---|
| Static entry | `frontend-mockup/index.html` | Bangla default, viewport, local assets, content-security policy and module entry. |
| Router | `app.js` | Hash route resolution, template loading, title, role synchronization, page focus and media cleanup. |
| Shared browser helpers | `core.js` | Translation, formatting, escaped text, accessible notices/dialogs, fixture episodes/events, local storage, QR/download helpers and the sole local-template `fetch`. |
| Shared presentation | `pages.js`, `home-cover.js` | Header/footer, patient home, Help/workspace entry, concern selection and interactive care-step preview. |
| Role navigation | `roles.js` | Four role choices, scoped navigation, judge journeys and guide progress. Role selection is presentation, not authorization. |
| Assisted/staff homes | `portals.js`, `walkthrough-data.js` | Role entry, staff seed preparation, PNG QR download and repeatable walkthrough record. |
| Intake | `screening.js` | Consent, manual questions, confirmation, fixed UI scenarios and transition to service comparison. No answer-driven clinical decision engine. |
| Service comparison | `places.js`, `content.js` | Fictional service/area fixtures, filtering and comparison; broad-area illustrative distances. |
| Care/referrals | `care.js` | My Care, visit barriers, safety-recheck screens, replacement reference, attendance, evaluation and corrections. |
| Supporting screens | `browse.js`, `medicines-data.js` | Medicine search, feedback, pharmacy/programme desks and local directory maintenance. |
| Local media | `media.js`, `qr-code.js` | Scripted topic replies, temporary note/media previews, native optional QR-image recognition and QR encoding. No upload, AI, transcription or audio analysis. |
| Reporting | `government.js`, `government-data.js`, `bangladesh-map.js` | Local country silhouette, eight seeded division fixtures, signal/coverage/outcome views, suppression and grouped CSV. |
| External-link setting | `site-config.js` | Empty-by-default, validated public Telegram bot URL; never a token or bot implementation. |
| Templates | `views/*.html` | Seventeen screen templates plus shared shell. Loaded from the same static origin. |
| Active assets | `assets/` | Committed CSS, local fonts, icon sprite, eight care scenes, medical pattern, paper grain and canonical logo. |

All module paths above are relative to [frontend-mockup/](../frontend-mockup/README.md). The app has no npm runtime imports. There is no React/Next.js application, framework server, database client or AI model.

## Local state and care continuity

`core.js` owns a versioned in-memory object containing episodes, references, events, feedback and local directory changes. It mirrors that object to `sessionStorage` where permitted. Explicit device-saving consent permits a filtered personal copy in `localStorage`; assisted episodes are excluded. Blocked storage falls back to memory. These browser stores do not establish privacy against other users of the same browser.

An episode has one current reference and can retain earlier references. Changing a destination marks the former reference as replaced while preserving the episode ID and event history. Self-report and staff-recorded arrival are separate. Evaluation is another action. Duplicate arrival/evaluation is prevented locally, and corrections append events.

Question drafts, conversations and media previews remain in memory. Language preference persists independently. Temporary media uses object URLs that are revoked on cleanup. Nothing is sent to a patient-record service because no such service exists.

## Independent reporting fixtures

Government reporting is not derived from local patient episodes. It reads a separate seeded aggregate fixture for eight divisions, two observation periods and two concern pathways. Selected area, period, concern and metric update the map, readable division buttons, detail panel and comparison table together.

Concern counts below ten are suppressed; complementary national concern count/share are also hidden. CSV applies the same display protection. This is a UI demonstration, not proof of real-world de-identification. Coverage uses active/planned sites; outcomes separate referred, recorded attendance, self-report and unresolved records. Reported barriers use a separate seeded cohort.

## UML activity: choosing a destination again

```mermaid
flowchart TD
    A[Open current care episode] --> B{Visit blocked?}
    B -->|No| C[Keep current reference]
    B -->|Yes| D[Choose a practical barrier]
    D --> E[Display safety-recheck screen]
    E --> F{Changed or urgent concern selected?}
    F -->|Yes| G[Show urgent-help information]
    F -->|Continue planning| H[Compare suitable alternatives]
    H --> I[Choose another destination]
    I --> J[Replace reference in same episode]
    J --> K[Retain earlier reference and events]
```

This is a local interaction activity diagram. The recheck does not run a medical classifier or evaluate a clinical threshold.

## Development architecture

| Tool | Purpose | Boundary |
|---|---|---|
| `tools/serve_frontend.py` | Standard-library `SimpleHTTPRequestHandler` with a threaded static server and larger connection backlog. | Static GET/HEAD file delivery, not an application backend; no custom submission handlers or records. |
| `tools/start_frontend.ps1` | Finds/reuses a healthy preview or chooses a free port. | Does not kill unrelated applications, commit or deploy. |
| Tailwind CLI and daisyUI | Compile `tools/ui/styles.css` into committed `assets/design.css`. | Development dependencies, not runtime services. |
| Playwright and axe | Exercise UI workflows and selected accessibility rules in Chrome. | Synthetic test data and localhost static preview only. |
| `tools/capture_screenshots.mjs` | Runs real browser interactions and writes documentation captures. | Loopback HTTP only; fails on unexpected transport, missing images or overflow. |
| `tools/check_repository.py` | Inventories all owned files and enforces source/dependency/transport rules and documentation links. | Read-only policy gate; not a general code-security proof. |
| `tools/check_frontend.py` | Validates served assets, module paths, routes, branding and file types. | Scans the served tree in addition to the whole-repository gate. |
| `tools/ui/prepare_*.py` | Explicitly invoked, source-attributed frontend asset preparation. | Asset downloads/PNG processing only; not AI generation or application integration. |

## File-placement rules

- The canonical logo is [the original unmodified PNG](../frontend-mockup/assets/brand/abhash-logo.png). Root duplicates are not needed.
- Current assets and their license notices stay under `frontend-mockup/assets/`.
- Screenshots, audit records and provenance summaries belong in `docs/`, outside the served website.
- Retired SVGs/rasters are in [the artwork archive](archive/artwork/README.md); the app must not request them.
- [The old README](reference/README.md) is historical prose. Its missing historical links and external deployment descriptions do not define current behavior.
- Local skill caches, installed dependencies and review output are ignored. The audit reports its exclusions explicitly.

## Non-goals and future concepts

There are no application endpoints, accounts, authorization, shared registry, SQL/schema/migration files, operational referral validation, inference SDKs, training, embeddings, transcription, model weights, webhooks or notification workers. There is no environment-file setup. Browser `BarcodeDetector` is permitted native QR recognition, not a medical/AI model integration.

Conceptual service responsibilities can be discussed in Markdown, as in [the root README's future-concepts section](../README.md#future-system-concepts-documentation-only). Implementing them in this repository is prohibited. [The frontend-only audit](FRONTEND_ONLY_AUDIT.md) documents checks and their limits.
