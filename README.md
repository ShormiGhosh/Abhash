<img src="frontend-mockup/assets/brand/abhash-logo.png" width="80" alt="Abhash logo">

# Abhash / আভাস

**Your next step in care. / সেবা পাওয়ার পথে পরের ধাপ।**

Abhash is an interactive, Bangla-first healthcare-navigation **frontend mockup**. It demonstrates a connected journey from noticing a concern to comparing care, keeping a reference, planning around barriers, and recording arrival separately from evaluation.

This submission contains the frontend, its local assets, a walkthrough guide and minimal viewing/verification utilities. **Backend, database and AI implementations are strictly prohibited and are not included.** All providers, care records and reporting figures are rehearsal fixtures; this is not a clinical service.

![Abhash patient homepage](docs/screenshots/home-en-desktop.png)

## Open the website

1. Extract the complete submission folder. Python **3.10 or newer** and a modern browser are required.
2. On Windows, double-click **`start-frontend.cmd`**, or run:

   ```powershell
   .\start-frontend.cmd
   ```

3. Open the address printed in the terminal, normally **http://127.0.0.1:3000/**. If that port is busy, use the address the launcher chooses.
4. Keep the terminal open. Press **Ctrl+C** in it when finished.

For a direct terminal launch on Windows, macOS or Linux, run this from the submission folder (`python3` may be your Python command):

```text
python tools/serve_frontend.py --port 3000
```

No npm installation, account, credentials, database setup or internet service is needed to view the site. Fonts, icons, illustrations and CSS are included locally. Use the HTTP address rather than opening `index.html` directly.

The default language is **Bangla**. Click **EN** for English or **বাংলা** to switch back. On phone-sized screens, the menu icon opens navigation; the four role choices remain visible.

## Judges' walkthrough

[USER_WORKFLOWS.md](USER_WORKFLOWS.md) contains the exact buttons, rehearsal inputs, expected results, optional branches, reset steps and Bangla labels for every role.

| User | Where to start | What to follow |
|---|---|---|
| **Patient** | Patient → Start guided journey | Consent → manual answers → confirmation → compare services → reference → My Care → visit support. |
| **Pharmacist** | Pharmacist → Start guided journey | Consented assistance → service choice → readable instructions → finish and clear the shared session. |
| **Facility staff** | Facility staff → Use the seed QR | Receiving-facility lookup → record attendance once → record evaluation separately → view the timeline. |
| **Government** | Government → Guided journey → Start guided journey | Grouped concern signals → compare areas/filters → service coverage → care outcomes. |

Suggested order: patient **5 minutes**, pharmacist **3**, staff **3**, government **4**. Exit the active guide before switching roles. Keep the patient handoff in the same browser tab; use the independent staff seed for a separate staff demonstration.

### Useful rehearsal inputs

- **Patient:** cough concern, **21 days**, **Not sure** for impact, **Khulna**. Confirm the information, compare services and choose **Riverbank Care Centre**. To show recovery, open **Visit support** → **Work or timing** and follow the recheck/planning screens toward a later service. The care ID stays the same when a reference is replaced.
- **Second pathway:** choose **Fever concerns** and use **3 days**. The other concern modules are planned screens, not complete journeys.
- **Staff:** select **Riverbank Care Centre** and use **`ABHASH-SEED-STAFF-01`**. **Use the seed QR** works without image recognition. If scanning is unsupported, type the readable token and click **Find referral**.
- **Government:** the initial 30-day fever view shows **Dhaka: 312 / 1,200 = 26%** and **Khulna: 96 / 640 = 15%**. Select areas using the map, readable division buttons or comparison table. Switch to coverage/outcomes to show their different denominators.

```mermaid
flowchart TB
    A[Choose self-use or pharmacy assistance] --> B[Consent and manual answers]
    B --> C[Review and confirm]
    C --> D[Compare listed care]
    D --> E[Keep reference and instructions]
    E --> F{Visit can happen?}
    F -->|Blocked| G[Recheck and explore support]
    G --> D
    F -->|Arrival| H[Record attendance]
    H --> I[Record evaluation separately]
```

## Four role views

| Pharmacist home | Facility staff home |
|---|---|
| ![Pharmacist homepage](docs/screenshots/pharmacist-en-desktop.png) | ![Staff homepage and prepared QR](docs/screenshots/staff-en-desktop.png) |

| Government reporting | Printable reference |
|---|---|
| ![Seeded government concern map](docs/screenshots/government-en-desktop.png) | ![Readable reference and local QR](docs/screenshots/referral-en-desktop.png) |

<details>
<summary>Bangla phone layout</summary>

![Bangla patient homepage on a phone-sized viewport](docs/screenshots/home-bn-mobile.png)

</details>

Screenshots show the actual frontend with synthetic records. Open the site to explore all **17 screens**, reporting tabs, medicine search, guided help and the complete journeys.

## What the demonstration does

- Runs consent, manual intake, answer review and scripted next-step screens.
- Compares fictional services by listed services, area, hours, fees and estimated distance.
- Creates browser-local references, QR images, downloaded instructions and printable slips.
- Preserves a care episode and its history when a blocked visit leads to a replacement reference.
- Separates self-report, attendance, evaluation and corrections; prevents duplicate local arrival events.
- Shows seeded government concern signals, coverage, outcomes and protected small groups.
- Provides fixed help topics, temporary local notes/media previews, medicine search and local structured feedback.

Role choices change the interface; they do not authenticate a user. Answers do not run a clinical decision engine. A reference is not a booking. Listed services are not live or verified. Government figures come from a separate fixed dataset and do not update from the patient demonstration; red is not a diagnosis, victim count or outbreak declaration.

Journeys stay in browser memory/session storage. Optional **Save on this device** keeps a personal summary locally; assisted episodes are excluded from that saved copy. These controls are not encryption or cross-device synchronization. Use rehearsal details only. The Telegram entry opens a coming-soon explanation because no official bot URL is configured; no bot service is included.

## Frontend architecture

```mermaid
flowchart TB
    Files[Static HTML, JavaScript, templates and local assets] --> Browser[Browser interface]
    Browser --> Roles[Patient, pharmacist, staff and government views]
    Roles --> State[Browser-local state and fixture data]
    State --> Views[Forms, service comparison, references and maps]
    Views --> Output[Local downloads and printing]
```

The website uses native HTML/JavaScript modules and committed CSS compiled from Tailwind/daisyUI. All application behavior runs in the browser. Python only serves static files; it has no application endpoints, submissions, patient-record persistence or business services. There are no database clients/schemas, AI SDKs/models, authentication services, webhooks or workers.

## Submission contents

```text
Abhash/
├── README.md                   Start here
├── USER_WORKFLOWS.md           Complete judges' presentation script
├── LICENSE                     Project code license
├── start-frontend.cmd          Windows launcher
├── frontend-mockup/            Working website: 17 screens and local assets
│   ├── index.html / *.js       Browser entry, features and fixtures
│   ├── views/                 Page templates
│   └── assets/                CSS, fonts, icons, illustrations and logo
├── docs/screenshots/           Six screenshots used in this README
├── source/styles.css          Editable frontend stylesheet source
└── tools/
    ├── start_frontend.ps1      Launcher and free-port selection
    ├── serve_frontend.py       Static-file preview only
    └── verify_frontend.py      Read-only submission checks
```

The canonical logo is [abhash-logo.png](frontend-mockup/assets/brand/abhash-logo.png). Asset license/provenance notices remain beside the relevant assets; they are required distribution records, not development guides or visible webpage credits. Development skills, design documents, historical archives, asset generators, Node dependencies and test/report caches are excluded. The stylesheet source is retained for later editing; rebuilding tools are not needed for this submission.

## Verify the submission

From the submission folder:

```text
python tools/verify_frontend.py
```

This read-only check verifies the file inventory, local imports/assets, required licenses, original logo, documentation links and known forbidden service/database/AI primitives. It rejects extra implementation/dependency files. If the judge ZIP is present, it also checks that its contents match the submission. It does not replace reviewing future code changes.

Delivery checks on **4 December 2026** passed **28 browser tests** and **23 verifier checks**. Browser coverage includes 80 route/language/viewport cases, QR/manual lookup, recovery, printing and selected accessibility rules. The judge ZIP was extracted and verified separately. These checks do not establish clinical accuracy or production readiness.

## Common presentation problems

| Problem | Resolution |
|---|---|
| Python is missing | Install Python 3.10+, reopen the terminal and retry. |
| Blank page from an HTML file | Open the printed HTTP preview address. |
| Previous records or an already-disabled attendance button | Follow [Reset between rehearsals](USER_WORKFLOWS.md#reset-between-rehearsals). |
| QR image cannot be recognized | Use the seed button or readable reference; native image recognition is optional. |
| Map filters are hidden | Expand **Reporting filters**. |
| A guide remains after switching roles | Click **Exit guide** before starting the new role's guide. |

Project code uses the [MIT license](LICENSE). Third-party assets retain their own licenses and notices.
