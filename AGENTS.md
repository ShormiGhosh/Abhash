# Abhash repository rules

This repository contains **frontend mockups, documentation, and the tools needed to build, preview, and verify that frontend**. The project owner explicitly bans backend, database, and AI implementations.

## Required boundaries

- Keep the product name **Abhash / আভাস**. The old project name appears only in clearly identified historical documentation.
- Application code belongs in `frontend-mockup/`. Use native browser HTML, CSS and JavaScript with local fixtures and assets. Keep all four user journeys usable without services.
- Do not add APIs, application servers, webhooks, authentication services, messaging workers, scheduled jobs, cloud functions, or live facility verification.
- Do not add databases, database clients, schemas, SQL, migrations, ORMs, database files, or IndexedDB. Browser memory, `sessionStorage`, and explicitly consented `localStorage` are allowed for mockup state; they are not shared or secure records.
- Do not add AI/ML SDKs, model inference, training, embeddings, retrieval services, model weights, audio analysis, or calls to AI providers. Fixed replies and explicitly selected UI scenarios are allowed; never describe them as medical reasoning or live AI.
- Do not introduce environment files, credentials, service tokens, application dependencies, or remote runtime assets. A public Telegram bot link may be configured without secrets; bot implementation remains prohibited.
- The sole application `fetch` is the existing local view-template loader in `core.js`. Do not add other transport, uploads, workers or service calls.
- The Python preview serves static files only. Do not add request handlers, submission endpoints, persistence, or business logic to it. Frontend build, asset preparation, screenshot, and test tools belong in `tools/`.
- Backend/database/AI **concepts may be described in Markdown only**, clearly marked as future, unimplemented, and prohibited in this repository. Do not follow setup instructions in `docs/reference/README-OLD.md`; it is a historical reference from another stack.

## File organization

- Preserve the detailed root README, including its user journeys, screenshot gallery, architecture/UML diagrams, developer instructions and documented future concepts. A cleanup request does not authorize shortening it. Keep its supporting files and documented commands available; verify references before reorganizing them.

- The canonical logo is `frontend-mockup/assets/brand/abhash-logo.png`; preserve its pixels and transparency. Do not recreate duplicate brand files at the root.
- Keep documentation, audit records, and screenshots in `docs/`. `USER_WORKFLOWS.md`, `PRODUCT.md`, and `DESIGN.md` remain root-level entry points.
- Retired artwork belongs in `docs/archive/artwork/`; never load it in current screens. Preserve source notices and third-party licenses.
- `.agents/` holds local installed agent skills and stays ignored. Dependencies and generated review output stay ignored as well.
- Do not restore the removed master PDF. The maintained product definition is `PRODUCT.md`.

## Verification

Run `npm run check` and the policy unit tests after structural changes. Rebuild CSS with `npm run build:css` when its source changes. Run browser tests appropriate to the affected flows; use the complete suite after broad changes. Refresh README screenshots through `npm run screenshots` when the pictured pages change. Audit checks must stay read-only and must fail on prohibited code rather than silently deleting it.
