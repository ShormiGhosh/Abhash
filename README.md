<p align="center">
  <img src="frontend-mockup/favicon.svg" width="64" height="64" alt="Abhash">
</p>

<h1 align="center">Abhash</h1>
<p align="center"><strong>Your next step in care.</strong><br>English / বাংলা · Frontend edition 1.0.0 · MIT</p>

Abhash is a bilingual, static frontend mockup for screening, care navigation, and follow-up. Its twelve responsive screens use sample content and browser-local demonstration flows. The approved visual design is preserved.

![Abhash desktop interface](frontend-mockup/docs/preview.png)

## Get started

On Windows, double-click **start-frontend.cmd**, or run it from PowerShell:

```powershell
.\start-frontend.cmd
```

Open the URL printed in the terminal, normally **http://127.0.0.1:3000/**. Keep the terminal open; stop with **Ctrl+C**. The launcher locates the frontend independently of your working directory, reuses a healthy preview, and skips ports occupied by other processes. Python 3 is required. There is no package installation, build step, account setup, or environment configuration.

To start manually from any folder:

```powershell
python -m http.server 3000 --bind 127.0.0.1 --directory "D:\Abhash\frontend-mockup"
```

Use HTTP serving rather than opening `index.html` directly. If a previous preview is unresponsive, stop it in its terminal, or use the launcher to find an available port.

## Explore the frontend

- **Five concern pathways** with structured questions and fixed guidance.
- **My Care** with local journey recovery, referral tickets, QR codes, and follow-up.
- **Pharmacy and public-health views** with populated sample activity.
- **Medicine Corner and Community** with search, reference cards, and local feedback.
- **English and Bangla**, responsive layouts, keyboard navigation, and reduced-motion support.
- **Companion and account previews** with scripted conversation and temporary media controls.

All application behavior runs in the browser. Sample data are fictional; accounts, attendance, and chat are interface previews. This edition contains no application backend, database integration, or AI implementation. Health content is for interface evaluation and is not a clinically validated service.

## Check before committing

From the repository root:

```powershell
python tools/check_frontend.py
git status --short
git diff --check
```

The checker verifies the static file structure, local assets, module references, branding, date cutoff, and absence of application packages or service implementations. Browser verification and prototype limits are documented in [the verification record](frontend-mockup/docs/VERIFICATION.md).

Review the files, then stage and commit them yourself. No commit or push is performed by the project tools.

## Project guide

| Resource | Contents |
| --- | --- |
| [Frontend guide](frontend-mockup/README.md) | Commands, screen links, sample journeys, hosting, and checks |
| [Verification record](frontend-mockup/docs/VERIFICATION.md) | Browser checks and prototype limits |
| [Changelog](CHANGELOG.md) | Initial 1.0.0 release |
| [License](LICENSE) | MIT terms |

Source lives in `frontend-mockup/`: HTML views, CSS, native JavaScript, and visual assets. It has no application packages, backend, database code, or AI integration. Map areas are static previews. Camera QR scanning depends on browser support; manual referral-ID entry is available.
