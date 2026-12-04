<img src="frontend-mockup/assets/brand/abhash-logo.png" width="88" alt="Abhash teal heart-embrace logo">

# Abhash / আভাস

**Your next step in care. / সেবা পাওয়ার পথে পরের ধাপ।**

Abhash is a Bangla-first, English/Bangla **interactive frontend mockup** for navigating a care journey in Bangladesh. It shows how someone can describe a concern, compare suitable services, keep a reference, recover when a visit is blocked, and distinguish reported attendance from facility-recorded arrival and evaluation.

**Repository rule: frontend and documentation only. Backend, database and AI implementations are strictly prohibited.** Local build, static preview, asset preparation and verification tools are permitted. Future service concepts may be described in Markdown; they are not installed, implemented or activated here.

![Abhash patient homepage with the teal cover and role selector](docs/screenshots/home-en-desktop.png)

**Start here:** [Open the website](#open-the-website-no-coding-required) · [User journeys](#four-users-four-journeys) · [Screenshots](#webpage-gallery) · [Architecture](#how-the-current-frontend-works) · [Developer setup](#developer-setup) · [Frontend-only audit](docs/FRONTEND_ONLY_AUDIT.md)

## Why Abhash exists

A useful next step needs more than a list of symptoms. Someone may not know which service to visit, may lose a verbal recommendation, or may be unable to attend because of work, cost or travel. A pharmacist can help with navigation, and facility staff can record arrival separately from a person's own report. Public-health teams need understandable grouped information without exposing individual journeys.

The central idea is **continuity of the same care journey**, including a changed plan when the first destination does not work out.

For a rehearsal, imagine a worker in Khulna who starts a cough-related journey but cannot reach the first listed clinic during working hours. Abhash demonstrates comparing a later option while keeping the same care ID and preserving the earlier reference in the history.

| Practical problem | What the frontend demonstrates |
|---|---|
| Unsure where to start | Concern selection, consent, manual questions and answer confirmation. |
| Advice without a destination | Service comparison by broad area, listed services, hours, fees and estimated distance. |
| An easily lost recommendation | A readable reference, local QR, downloaded instructions and printable slip. |
| A visit blocked by everyday barriers | Visit support, a safety-recheck screen and a replacement reference in the same episode. |
| Unclear handoff from assistance to arrival | Distinct pharmacist and facility-staff journeys. |
| Confusing programme numbers | Separate concern volume, screened-episode share, service coverage and attendance figures. |

This is not a clinical service. Enter rehearsal details only. Providers and government figures are fictional/seeded, questions do not run a medical decision engine, and the medicine catalogue has not been clinically validated.

## Open the website: no coding required

**Windows:** install Python **3.10 or newer**, open the project folder and double-click **`start-frontend.cmd`**. Alternatively, open PowerShell in the folder and run:

```powershell
.\start-frontend.cmd
```

Open the address printed in the terminal, normally **http://127.0.0.1:3000/**. Keep that terminal open; press **Ctrl+C** there to stop the preview. If the port is occupied, the launcher reuses a healthy Abhash preview or selects another port. Always use the printed address.

**macOS/Linux or direct terminal launch:** run this from the project folder, using `python3` if that is your Python command:

```text
python tools/serve_frontend.py --port 3000
```

Viewing needs **Python and a modern browser**, without npm, database setup, credentials or an internet service. Committed CSS, fonts, icons and illustrations are local. Use the HTTP address rather than double-clicking `index.html`; native JavaScript modules load through the static preview.

The website starts in **Bangla**. Click **EN** for English; **বাংলা** switches back. On a phone-sized screen the menu icon opens navigation, while the four role choices remain visible. Use your browser's responsive/device view to inspect the phone layout on a computer.

| What you see | What to do |
|---|---|
| Python is missing | Install Python 3.10+, reopen the terminal and try again. Check `py -3 --version` or `python --version` on Windows. |
| Port 3000 belongs to another application | Use the printed port, or run `.\start-frontend.cmd 3010`. Do not stop unrelated applications. |
| A blank page after opening a file | Use the HTTP preview, not a `file://` address. |
| Earlier records or disabled arrival actions | Follow [the reset instructions](USER_WORKFLOWS.md#reset-between-rehearsals). State is browser-local. |
| QR-image scanning is unavailable | Enter the readable reference manually. The staff seed also works without image recognition. |
| Telegram says it is coming soon | No official bot URL has been supplied. Use **Continue on the website**. |

## Four users, four journeys

The header changes the visible workspace for **Patient**, **Pharmacist**, **Facility staff**, and **Government**. These are frontend presentation choices; **they do not authenticate users or enforce a security boundary**.

[USER_WORKFLOWS.md](USER_WORKFLOWS.md) is the complete presentation script: exact buttons, rehearsal inputs, expected results, exception branches, reset instructions and Bangla equivalents. Start with these short versions:

| User | First click | Main journey | Detailed guide |
|---|---|---|---|
| Patient | **Patient** → **Start guided journey** | Consent → answer → confirm → compare → reference → My Care → support/arrival. | [Patient](USER_WORKFLOWS.md#1-patient-workflow) |
| Pharmacist | **Pharmacist** → **Start guided journey** | Consented assistance → service choice → instructions → finish and clear. | [Pharmacist](USER_WORKFLOWS.md#2-pharmacist-workflow) |
| Facility staff | **Facility staff** → **Use the seed QR** | Lookup → receiving-facility check → attendance → separate evaluation. | [Staff](USER_WORKFLOWS.md#3-facility-staff-workflow) |
| Government | **Government** → **Guided journey** → **Start guided journey** | Concern signals → area comparison → coverage → outcomes. | [Government](USER_WORKFLOWS.md#4-government-workflow) |

### Patient: keep the journey connected

1. Select **Patient**, choose **Cough & breathing**, then **Start a check**. **Start guided journey** is an alternative guided entry.
2. Read and check the consent statement; click **Continue**.
3. For rehearsal, enter **21 days**, choose **Not sure** for impact, and select **Khulna**. Click **Review the information**, then **Confirm information**.
4. Click **Compare services**, compare the listed options, and choose **Riverbank Care Centre**.
5. Keep the reference or download instructions. **Print the reference** respects the concern-hiding preference. A reference is not a booking.
6. Click **Return to My Care**. To show recovery, open **Visit support** → **Work or timing** → **Find the next step**, then follow the planning/recheck screens to an alternative service. The care ID stays the same; the reference changes.

Use **Fever concerns** with **3 days** for the second implemented demonstration. Dehydration, skin/sensation and child breathing remain planned interface modules. Answers do not determine clinical urgency; QA scenarios explicitly select scripted display states.

### Pharmacist: assist, then clear

Select **Pharmacist** and start its guided journey. Complete consent and manual intake with the person, choose a listed service, and hand over the readable or printed reference. In **Assisted sessions**, use **Open / finish session**, then **Finish & clear this session**.

Assistance does not give the pharmacist a prescribing role or authority to confirm arrival. Assisted episodes are excluded from the saved personal-patient copy. Clearing a browser session cannot retrieve already downloaded or printed files.

### Facility staff: scan, check, record separately

1. Select **Facility staff** and optionally **Download seed QR**.
2. Click **Use the seed QR**, or open **Scan & validate**, select **Riverbank Care Centre**, enter **`ABHASH-SEED-STAFF-01`**, then **Find referral**.
3. Check the receiving facility and prepared-record notice.
4. Click **Record attendance** once. Evaluation is still unrecorded.
5. Click **Record evaluation started**, then **View patient timeline** to show separate events.

An incorrect receiving facility is rejected in the mockup. Repeating arrival cannot add another arrival event. Corrections append history. The seed is a dedicated rehearsal record, not proof of real attendance. Browser-created references resolve only in their originating browser state.

### Government: compare grouped signals responsibly

Select **Government**. Open **Reporting filters** on phones. Use the map markers, readable division buttons or comparison table to choose an area.

- At the initial **30-day fever** setting, **Dhaka** shows **312 / 1,200 = 26%**; **Khulna** shows **96 / 640 = 15%**.
- Switch Khulna to **Cough & breathing concerns**: **128 / 640 = 20%**. **Concern volume** and percentage share answer different questions.
- Select **7 days** and **Sylhet** to demonstrate small-group protection. Concern count/share and complementary national figures are hidden.
- Open **Service coverage** for active/planned sites, then **Care outcomes** for referred, recorded-attendance, self-report and unresolved counts.
- **Mark for human review** changes browser memory only; no alert is sent. CSV export contains grouped fixtures with the same suppression rules.

Government figures are a separate fixed dataset, **not calculated from the patient journey you just completed**. Red means a display band or coverage gap, not confirmed disease, victims, severity or an outbreak. This demonstration's suppression rule is not a real-world anonymity guarantee.

### A suggested judges' presentation

Allow roughly **15 minutes**: patient 5, pharmacist 3, staff 3, government 4. Exit the active guide before changing roles. Keep the patient handoff in the same tab; use the independent staff seed when demonstrating staff separately. [The full guide](USER_WORKFLOWS.md) covers every click and recovery branch.

```mermaid
flowchart TB
    A[Notice a concern] --> B{How to begin?}
    B --> C[Self-use]
    B --> D[Pharmacy assistance]
    C --> E[Consent and manual answers]
    D --> E
    E --> F[Review and confirm]
    F --> G[Scripted next-step screen]
    G --> H[Compare listed care]
    H --> I[Keep reference and instructions]
    I --> J{Visit can happen?}
    J -->|Blocked| K[Recheck and explore support]
    K --> H
    J -->|Arrival| L[Facility records attendance]
    L --> M[Record evaluation separately]
```

This is the nontechnical demonstration flow. Its states are local frontend behavior, not operational referrals or medical assessments.

## Webpage gallery

All **22 app screenshots are embedded in this README**: the English patient homepage above and the 21 screenshots below. They cover all **17 screens**, two additional government reporting tabs, a manual-intake question, and Bangla desktop/phone layouts. These are captures of the actual local interface using rehearsal data. The project logo is separate and is not counted as an app screenshot. [The standalone gallery](docs/SCREENSHOTS.md) provides individual captions, routes and viewport sizes; [the capture manifest](docs/screenshots/manifest.json) records each image.

| Pharmacist home | Facility staff home |
|---|---|
| ![Pharmacist home and guided journey](docs/screenshots/pharmacist-en-desktop.png) | ![Staff home and prepared QR](docs/screenshots/staff-en-desktop.png) |

| Intake consent | Manual intake question |
|---|---|
| ![Consent before starting the cough intake](docs/screenshots/screen-en-desktop.png) | ![Manual duration question with rehearsal input](docs/screenshots/screen-question-en-desktop.png) |

| Compare care | Keep a reference |
|---|---|
| ![Service comparison](docs/screenshots/facilities-en-desktop.png) | ![Readable reference and local QR](docs/screenshots/referral-en-desktop.png) |

| My Care | Facility reference lookup |
|---|---|
| ![Current patient journey](docs/screenshots/care-en-desktop.png) | ![Prepared facility record with separate attendance and evaluation actions](docs/screenshots/verify-en-desktop.png) |

| Government concern signals | Government service coverage |
|---|---|
| ![Seeded grouped signals map](docs/screenshots/government-en-desktop.png) | ![Seeded active and planned care-site coverage](docs/screenshots/government-coverage-en-desktop.png) |

| Government care outcomes | Programme workspace |
|---|---|
| ![Attendance and unresolved outcomes](docs/screenshots/government-outcomes-en-desktop.png) | ![Programme activity from local browser journeys](docs/screenshots/dashboard-en-desktop.png) |

| Assisted-access directory | Assisted-session workspace |
|---|---|
| ![Directory of fictional pharmacy-assisted access points](docs/screenshots/pharmacies-en-desktop.png) | ![Pharmacist desk for starting and clearing assisted sessions](docs/screenshots/pharmacy-en-desktop.png) |

| Guided help and local notes | Help and privacy |
|---|---|
| ![Fixed help topics and temporary conversation notes](docs/screenshots/assistant-en-desktop.png) | ![Help, privacy information and Telegram access explanation](docs/screenshots/help-en-desktop.png) |

| Medicine library | Community feedback |
|---|---|
| ![Searchable educational medicine reference](docs/screenshots/medicines-en-desktop.png) | ![Structured local feedback about barriers to care](docs/screenshots/community-en-desktop.png) |

| Workspace entry | Bangla desktop presentation |
|---|---|
| ![Guest and staff workspace choices without authentication](docs/screenshots/account-en-desktop.png) | ![Bangla patient homepage on desktop](docs/screenshots/home-bn-desktop.png) |

### Bangla phone presentation

![Bangla patient homepage at a 390-pixel phone viewport](docs/screenshots/home-bn-mobile.png)

## What works, and what is simulated?

| Area | Working frontend behavior | Boundary |
|---|---|---|
| Intake | Consent, required fields, review/edit and confirmation. | Scripted guidance; no diagnosis, clinical engine or AI interpretation. |
| Directory | Local filters, comparison and browser-local directory edits. | Providers, hours, fees and distances are unverified fixtures; no GPS, routing or live availability service. |
| References | IDs/QR, replacement history, downloads and print controls. | No shared registry, booking or cross-device lookup. |
| Staff | Receiving-facility comparison, duplicate prevention and event history. | No staff identity verification or operational attendance validation. |
| Government | Seeded maps, filters, area selection, protected groups and CSV. | No surveillance, patient feed, case detection or actual victims counted. |
| Guided help | Fixed topic replies, escaped local notes and temporary media previews. | No model, diagnosis, transcription, audio analysis or upload. |
| Medicines | Search and pagination over 103 retained reference entries. | Educational source-linked material; not validated prescribing advice. |
| Community | Structured choices and local totals. | No shared feedback database. |
| Telegram | Homepage/Help entry and validated public-link configuration. | Default URL is empty; no bot, webhook or continuity service. |
| Accounts/workspaces | Workspace choices and local controls. | No signup, login, authorization or identity provider. |

### What stays in the browser?

Journeys live in memory and are mirrored to **sessionStorage** when available. Optional **Save on this device** permits a personal summary in **localStorage**; pharmacy-assisted episodes are filtered out. Language preference is local too. Storage refusal falls back to memory. These controls are not encryption, authentication or a shared database; tab duplication and browser session restoration follow browser behavior.

Question drafts, help notes and media previews remain in memory. File controls preview local files through browser object URLs; nothing is submitted. Object URLs are revoked when previews are cleared or the route changes. QR-image recognition uses optional browser **BarcodeDetector**, with manual entry as the fallback.

**Self-report, recorded attendance, evaluation, diagnosis and recovery are different concepts.** Local workflow events do not establish a medical outcome. Do not enter real health information.

## How the current frontend works

### Generalized architecture

```mermaid
flowchart TB
    Visitor[Person or judge] --> Browser[Browser: all application behavior]
    Static[Static preview: files only] -->|HTML, modules, templates, assets| Browser
    Browser --> Roles[Four role views and hash navigation]
    Roles --> UI[Forms, comparison, references and reporting]
    UI --> State[Browser-local state and events]
    State --> Session[Memory and sessionStorage]
    State -->|Explicit personal-saving consent| Saved[localStorage]
    Fixtures[Local directory and scripted fixtures] --> UI
    Gov[Separate seeded aggregate fixture] --> UI
    UI --> Output[Local QR, downloads and printing]
    Source[Stylesheet source] --> Build[Tailwind and daisyUI tooling]
    Build --> CSS[Committed local CSS]
    CSS --> Static
```

Only `frontend-mockup/` is served. Python transfers static files; it accepts no application submissions, implements no API and stores no records. There is no runtime Node server. The only application `fetch` loads local `views/*.html` in `core.js`; service requests are prohibited.

### UML sequence: reference to recorded arrival

```mermaid
sequenceDiagram
    actor Person
    participant UI as Browser interface
    participant State as Browser-local state
    actor Staff as Staff role in same browser
    Person->>UI: Confirm rehearsal answers
    UI->>State: Create local care episode
    Person->>UI: Choose listed facility
    UI->>State: Create reference and event
    State-->>UI: Readable ID and local QR
    UI-->>Person: Display or download instructions
    Staff->>UI: Enter reference or use seed QR
    UI->>State: Find local reference and compare facility
    alt Receiving facility matches
        Staff->>UI: Record attendance
        UI->>State: Append arrival event once
        Staff->>UI: Record evaluation started
        UI->>State: Append separate evaluation event
    else Wrong facility
        UI-->>Staff: Explain mismatch and omit confirmation action
    end
```

The diagram shows one browser's state. It does not imply synchronization between a patient's device and a staff device.

### UML class view: frontend data concepts

```mermaid
classDiagram
    class Episode {
        id
        pathway
        source
        area
        referralId
        barrier
    }
    class Reference {
        id
        token
        episodeId
        facilityId
        status
        evaluation
    }
    class JourneyEvent {
        id
        episodeId
        referralId
        type
        at
    }
    class FacilityFixture {
        id
        listedServices
        listedHours
    }
    class GovernmentAreaFixture {
        division
        screened
        concernCount
        activeSites
        plannedSites
    }
    Episode "1" --> "0..*" Reference : retains replacements
    Episode "1" --> "0..*" JourneyEvent : local history
    Reference --> FacilityFixture : destination
```

These are local JavaScript objects and conceptual fixture fields, **not a database schema**. Government fixtures are intentionally independent. [ARCHITECTURE.md](docs/ARCHITECTURE.md) maps the modules to these responsibilities.

## Developer setup

The stack is **native HTML/JavaScript modules, Tailwind CSS 4 and daisyUI 5**. Browser tests use Playwright, installed Google Chrome and axe. Node.js **24** was used for tooling. Python **3.10+** runs previews and policy checks. Viewing requires no Node or extra Python packages.

```powershell
npm ci
npm run check
npm run test:policy
npm run build:css
.\start-frontend.cmd
```

For CSS edits, run `npm run watch:css` in another terminal. Edit **`tools/ui/styles.css`**; the committed generated output is **`frontend-mockup/assets/design.css`**. Do not hand-edit compiled CSS. Modules and HTML templates need no application bundler.

### Verification and screenshots

```powershell
npm run check
npm run test:policy
npm test
git diff --check
```

- **`check`** audits the whole project boundary, documentation links and complete README screenshot coverage, then the served frontend's modules, assets, branding and routes.
- **`test:policy`** verifies rejection of temporary negative fixtures: backend folders, SQL/database/model files, environment files, forbidden dependencies, service calls and custom preview endpoints.
- **`test`** exercises browser workflows and selected accessibility rules in installed Google Chrome. It starts/reuses a localhost static preview on **4173**. Use a free test port/configuration if another application owns it.
- **`git diff --check`** checks patch whitespace. These commands never commit, push or deploy.

To refresh screenshots, start the normal preview and run:

```powershell
npm run screenshots -- --base-url http://127.0.0.1:3000/
```

Use the printed port. This tool accepts localhost HTTP only, exercises intake and role screens, checks images/overflow/network requests, and writes **22 PNGs** and a manifest under `docs/screenshots/`. Capture data is synthetic.

Optional asset-preparation tools are separate from viewing/testing. Storyset and paper-texture preparation use Python's standard library and fetch source artwork only when explicitly run. The retired DrawKit preparation tool also needs Pillow and writes to the archive. These are frontend image-processing tools, not AI inference; opening the site does not run them.

### Configuration

There is **no `.env` file, database URL, service key or AI token to configure**. Do not follow the old README's service setup instructions.

The optional **public** `telegramBotUrl` in `frontend-mockup/site-config.js` is currently empty. Once an official bot address is supplied, its HTTPS link may be entered there; never add a bot token. The link opens separately without care records. Bot implementation remains prohibited here.

### Routes

Append these to the preview address, for example `http://127.0.0.1:3000/#/staff`.

| Route | Screen |
|---|---|
| `#/` | Patient home |
| `#/pharmacist` | Pharmacist home |
| `#/staff` | Staff home and QR rehearsal |
| `#/government` | Government concern signals |
| `#/screen` | Consent and manual intake |
| `#/facilities` | Find and compare care |
| `#/care` | My Care and visit support |
| `#/referral` | Current local reference |
| `#/verify` | Facility lookup and local confirmation |
| `#/pharmacies` | Assisted-access directory |
| `#/pharmacy` | Assisted-session workspace |
| `#/dashboard` | Browser-activity programme workspace |
| `#/assistant` | Scripted help and notes |
| `#/medicines` | Medicine reference library |
| `#/community` | Local structured feedback |
| `#/account` | Workspace choices |
| `#/help` | Help, privacy and About Abhash |

Reporting tabs use `#/government?tab=coverage` and `?tab=outcomes`; directory maintenance uses `#/dashboard?tab=directory`. These are frontend query states, not service endpoints.

## Repository layout

```text
Abhash/
├── README.md                   Product, setup and architecture
├── USER_WORKFLOWS.md           Exact user and judges' walkthroughs
├── PRODUCT.md / DESIGN.md      Current scope and visual system
├── AGENTS.md                   Mandatory frontend-only contributor rules
├── CHANGELOG.md / LICENSE      History and project code license
├── start-frontend.cmd          Windows launcher
├── package.json / lockfile     Development dependencies only
├── playwright.config.js       Browser-test configuration
├── frontend-mockup/            The only served website directory
│   ├── index.html / app.js     Entry, routing and focus
│   ├── *.js                   Browser features, helpers and fixtures
│   ├── views/                 Templates for 17 screens
│   └── assets/                Current artwork, fonts, icons and CSS
│       └── brand/             Canonical logo and notice
├── docs/
│   ├── ARCHITECTURE.md         Technical module map
│   ├── FRONTEND_ONLY_AUDIT.md  Boundary audit and limits
│   ├── VERIFICATION.md         Current frontend verification
│   ├── ATTRIBUTION.md          Provenance and license records
│   ├── SCREENSHOTS.md          Complete webpage gallery
│   ├── screenshots/           22 captures and a manifest
│   ├── reference/             Historical README, clearly marked
│   └── archive/artwork/       Retired assets, outside current pages
├── tools/
│   ├── check_repository.py    Whole-project boundary check
│   ├── check_frontend.py      Served-file and route checks
│   ├── serve_frontend.py      Static-file preview only
│   ├── start_frontend.ps1     Launcher and safe port selection
│   ├── capture_screenshots.mjs Documentation screenshots
│   ├── ui/                    CSS source and asset preparation
│   └── tests/                 Browser and policy tests
└── .impeccable/                Design metadata and surface notes
```

Local `.agents/` skills, `node_modules/`, `.artifacts/` and browser-test output stay ignored. They are local tooling/cache, not delivered application source. Audit exclusions are explicit.

The former master PDF has been **removed**. The user-supplied logo is preserved without pixel changes at [its canonical asset path](frontend-mockup/assets/brand/abhash-logo.png); its root duplicate was verified byte-identical before removal. Superseded artwork is [archived outside the frontend](docs/archive/artwork/README.md), with provenance retained.

## Future system concepts: documentation only

The supplied [historical README](docs/reference/README.md) inspired the care-handoff narrative, participant responsibilities and diagrams. Its Next.js/React/Supabase stack, deployment, all-five-pathway clinical logic, authentication and AI services **do not describe this implementation**.

The broader documented concern scope is cough/respiratory concerns, fever/mosquito-related concerns, diarrhoea/dehydration, skin/sensation and child breathing. Only cough and fever have complete current demonstrations. The historical reference also names PostgreSQL, Gemini, Google HeAR, Telegram Bot API and Resend; these are vocabulary for the earlier concept, not dependencies, configured services or setup requirements for Abhash.

These concepts concern a separately authorized future system. They create **no exception to the implementation ban** here.

| Future concern | Concept worth documenting | Status here |
|---|---|---|
| Clinical guidance | Clinician-reviewed, versioned safety logic and reviewed Bangla content. Optional explanations cannot downgrade urgency. | No clinical engine; scripted UI only. |
| Identity/access | Consent, organization-scoped staff roles, independent confirmation and auditable corrections. | No account or authorization service. |
| Shared records | Minimal records, retention/deletion governance and safe referral continuity. | No database, schemas, migrations or shared registry. |
| Service information | Verified participation, freshness and access conditions. | Fictional local directory. |
| Public-health reporting | Governed grouped signals, denominators, disclosure review and human interpretation. | Separate seeded dataset; no patient feed or surveillance. |
| Alternate access | A governed Telegram channel and generic reminders without health details. | Public-link UI only; no bot, webhook or notification worker. |
| Optional AI/audio research | Bounded explanations or investigational audio with separate evidence and clinical/privacy governance; never diagnosis, prescribing or safety overrides. | No SDK, training, inference, embeddings, retrieval or model files. |
| Incentives | Accountability and conflicts evaluated independently of clinical results or referral volume. | No payment/reward engine, paid ranking or volume incentive. |

```mermaid
flowchart TB
    subgraph Future[DOCUMENTATION ONLY - unimplemented and prohibited here]
        Channels[Web and assisted access] --> Identity[Governed identity and consent]
        Identity --> Service[Audited care-workflow service]
        Service --> Records[Minimal shared records]
        Service --> Directory[Verified service directory]
        Service --> Reporting[Reviewed grouped reporting]
        Service -. separately governed optional capability .-> Explanation[Bounded explanations or audio research]
        Service -. generic communication only .-> Messages[Alternate access and reminders]
    end
```

This is not a deployment plan or implementation request. The current frontend works without these components. No clinical approval, real partnerships, measured referral completion, national disease counts or production privacy are claimed.

## Contributing and design records

Read [AGENTS.md](AGENTS.md), [PRODUCT.md](PRODUCT.md) and [DESIGN.md](DESIGN.md). Keep both languages usable, preserve the blue/jade identity and supplied logo, and retain the role workflows. The interface uses local care scenes, a medical pattern at **15%**, subtle paper grain and readable foreground surfaces. The neighbourhood has three equally spaced houses with triangular roofs and aligned labels.

For a frontend change: update source → rebuild CSS if needed → run policy/static checks → test affected journeys → refresh affected documentation/screenshots. Adding a service is not a permitted way to make a mockup control work; use explicit local state and document its boundary.

Development used OpenAI Codex and installed design skills including Impeccable and daisyUI. These tools do not constitute an AI feature in the website. [ATTRIBUTION.md](docs/ATTRIBUTION.md) records Lucide, fonts, Storyset, paper-texture and map provenance. The removed source-credit blocks remain absent from product pages.

Project code uses the [MIT license](LICENSE). Third-party assets retain their own licenses; MIT does not replace them. See [verification](docs/VERIFICATION.md), [the frontend-only audit](docs/FRONTEND_ONLY_AUDIT.md) and [the changelog](CHANGELOG.md) for evidence and limits.
