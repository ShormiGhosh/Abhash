# Frontend-only repository audit

Audit date: **4 December 2026**. Product: **Abhash / আভাস**. Scope: the current repository and local browser mockup, not the separate project described in the historical README.

## Owner's mandatory boundary

Only frontend mockups, documentation, and frontend build/preview/test/asset tools are allowed. **Backend, database and AI implementation code is prohibited**, including optional or disabled integrations. Future concepts may be discussed in Markdown, clearly labelled unimplemented. An archived description does not authorize code, credentials, dependencies or deployment.

The initial review found an existing native browser application, not an application backend. The previous guard scanned only `frontend-mockup/`; it did not enforce the root/tooling boundary. The supplied historical README described a different Next.js/React/Supabase/AI system and contained instructions that do not apply here. Those claims are now isolated as historical prose.

## Organization changes

| Previous placement | Current placement or disposition |
|---|---|
| Root master working PDF | Removed at the owner's explicit request. `PRODUCT.md`, `DESIGN.md` and `USER_WORKFLOWS.md` define current scope. |
| Root `Teal Heart Embrace Icon.png` plus active logo copy | One canonical original PNG remains in `frontend-mockup/assets/brand/abhash-logo.png`. SHA-256 equality was checked before deleting the duplicate. |
| Root `README-OLD.md` | Preserved verbatim under `docs/reference/`, with a separate historical-status notice. |
| `frontend-mockup/docs/` | Documentation moved to `docs/`; the preview moved into the screenshot gallery. |
| `frontend-mockup/healthcare/` | Retired rasters moved outside the served tree to `docs/archive/artwork/healthcare/`. |
| Retired DrawKit, connected background and corner SVGs | Archived outside the frontend under `docs/archive/artwork/`; licensing records retained. |
| Ambiguous artwork preparation filenames | `prepare_drawkit_archive.py` writes to the archive; `prepare_paper_texture.py` prepares the current texture without regenerating removed corner artwork. |
| Unclear future contributor scope | Root `AGENTS.md` now records the mandatory frontend-only rules. |

Canonical-logo SHA-256: `acfecbcb02b2a640753bc255664c4d28094d38b99769ef359f57916231e9f14a`. Its pixels, transparency and dimensions are unchanged.

## Verification matrix

| Concern | Source review and automated enforcement | Result for the current implementation |
|---|---|---|
| Application backend | Whole-tree directory/file inventory, approved executable-source inventory, dependency and script checks; preview-handler inspection. | Native browser modules and static-file tooling only. No API routes, webhooks, background workers or application server implementation. |
| Database | Reject database directories, SQL/schema/migration and database artifacts, prohibited clients/imports and IndexedDB primitives. | No database client, schema, migration, stored database or connection. Browser session/local storage remains explicit mockup state. |
| AI/ML | Reject model files, notebooks, unapproved dependencies/imports and known inference/training-related primitives. | No AI SDK, model download/loading, inference, training, embeddings or audio analysis. Help replies and guidance are fixed UI content. |
| Transport | Sole approved app fetch is the fixed local view-template loader; reject other fetches, WebSocket, XHR, SSE and beacon primitives. Browser tests/captures check actual requests. | Local modules/templates/assets; no application submissions or runtime service integration. External educational/source links are ordinary user navigation. |
| Dependencies | Root package permits only the five declared frontend development dependencies; nested application packages and runtime dependencies are rejected. | Tailwind CLI, Tailwind, daisyUI, Playwright and axe only at the declared development boundary. |
| Python tools | Parse imports and check approved tool locations; reserve HTTP static tooling for the preview helper. | Standard-library tooling; Pillow is optional only for the retired DrawKit asset-preparation script. No Python app/AI stack. |
| Secrets/configuration | Reject `.env*` files, service environment manifests and app/service setup artifacts. | No environment files or service credentials required. Public Telegram URL setting is empty; a public link is not a bot implementation. |
| Documentation | Check current local Markdown/image links. Future service concepts are prose with explicit status. | Current instructions describe Abhash; historical setup is marked inapplicable and is not executed. |
| Branding/assets | Active frontend branding and asset checks; compare supplied logo hashes; capture actual rendered pages. | Canonical logo retained; PDF removed; unused artwork separated; local current scenes, fonts and pattern retained. |

## Enforcement and regression tests

The detailed README and its supporting documentation, 22 screenshots and documented frontend tooling are retained. Current static checks cover **137 repository files including the local ZIP** and **63 served frontend files across 17 screens**; **17 policy tests pass**, including complete screenshot embedding in the README. Browser verification covers **28 passing tests**; earlier review includes **six parsed/rendered diagrams** and **eight passing static-preview boundary probes**, summarized in [VERIFICATION.md](VERIFICATION.md). No backend, database or AI implementation was found in the audited project source.

The final README-preserving cleanup removed the unreferenced verifier wrapper and editor-only configuration files. No byte-identical duplicate source/assets were found. The full README, every embedded screenshot, linked documentation, required licenses and documented tool commands were preserved. Generated dependencies and review reports are disposable and are excluded from the judges' ZIP; `npm ci` restores the documented development dependencies when needed.

Run from the root:

```text
npm run check
npm run test:policy
npm test
git diff --check
```

`npm run check` runs both `tools/check_repository.py` and `tools/check_frontend.py`. The first gate includes files outside the served frontend, so placing forbidden implementation at the root or in a documentation folder is not an escape. Source inventory additions require an explicit review/update of the frontend/tool allowlist, not merely a renamed folder.

The policy suite creates temporary negative fixtures outside this repository, checks rejection, and removes them. It does not start a backend or model. It covers frontend/prose acceptance, misplaced backend source, SQL/database/model artifacts, environment files, runtime/AI dependencies, external and same-origin service calls, database/inference/transport primitives, custom preview submission handlers, unapproved Python imports, executable files disguised as documentation, reported local exclusions and missing screenshot links.

Browser tests exercise consent, local state, role changes, referral replacement, separate arrival/evaluation, seed QR/manual lookup, wrong-facility rejection, grouped reporting, privacy controls and selected accessibility rules. Captures cover every screen and check actual image loading, overflow and network requests. [VERIFICATION.md](VERIFICATION.md) records completed runs rather than assuming that a static pass establishes browser behavior.

## Audit scope and honest limits

The source audit includes owned files in `frontend-mockup/`, `tools/`, `docs/`, root configuration and design metadata. It excludes `.git`, `node_modules`, `.agents`, generated `.artifacts`, browser caches/reports and Python bytecode caches. Exclusions are listed by the machine-readable audit; they are not delivered application implementations. Package declarations/lockfile and actual browser requests are considered separately from ignored installed vendor code.

This is a read-only policy and regression gate, supported by manual source inspection. Regex/AST checks cannot prove the absence of every disguised or obfuscated future implementation, and dependency allowlists are not a supply-chain security certification. A clean check does not replace reviewing a diff or testing runtime behavior. Actual external-link destinations, native QR readers, every browser and clinical accuracy are outside these checks.

Static-file preview is permitted tooling, not a business API. Browser storage is local UI state, not a shared patient database. `BarcodeDetector` reads QR images locally; it is not a clinical model. Asset-processing tools fetch artwork only when explicitly invoked. Installed coding-agent skills and AI-assisted development are separate from website AI functionality.

The current frontend has no backend, database or AI implementation. Future proposals remain documentation-only and must not silently become optional source packages or disabled services in this repository.
