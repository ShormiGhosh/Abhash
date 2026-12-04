# Abhash webpage screenshots

Actual Chrome captures of the current frontend, taken on 4 December 2026. All displayed records and figures are rehearsal fixtures. These images do not establish operational services or clinical outcomes.

[Return to the main README](../README.md) · [User workflows](../USER_WORKFLOWS.md) · [Capture manifest](screenshots/manifest.json)

Regenerate with `npm run screenshots -- --base-url http://127.0.0.1:3000/` after starting the local preview; substitute its printed port. No image generation is used.

## 1. home en desktop

Patient home, English desktop; fresh browser state.

Route: `#/`. Language: **en**. Viewport: **1440 × 1000**.

![Patient home, English desktop; fresh browser state.](screenshots/home-en-desktop.png)

## 2. screen en desktop

Consent before intake; no diagnosis or inference.

Route: `#/screen?source=self&pathway=cough`. Language: **en**. Viewport: **1440 × 1000**.

![Consent before intake; no diagnosis or inference.](screenshots/screen-en-desktop.png)

## 3. screen question en desktop

Manual rehearsal input: 21 days; not clinically interpreted.

Route: `#/screen?source=self&pathway=cough&scenario=normal&step=intake&q=0`. Language: **en**. Viewport: **1440 × 1000**.

![Manual rehearsal input: 21 days; not clinically interpreted.](screenshots/screen-question-en-desktop.png)

## 4. facilities en desktop

Listed fictional services for the confirmed rehearsal episode.

Route: `#/facilities?patient=ABHASH-CARE-7E005325&pathway=cough&area=khulna&sort=distance`. Language: **en**. Viewport: **1440 × 1000**.

![Listed fictional services for the confirmed rehearsal episode.](screenshots/facilities-en-desktop.png)

## 5. referral en desktop

Browser-local reference and QR created by the rehearsal; not a booking.

Route: `#/referral?token=08770be3-0e08-47d9-87f2-fb606e1099ea`. Language: **en**. Viewport: **1440 × 1000**.

![Browser-local reference and QR created by the rehearsal; not a booking.](screenshots/referral-en-desktop.png)

## 6. care en desktop

Same browser-local patient episode after creating a reference.

Route: `#/care?patient=ABHASH-CARE-7E005325`. Language: **en**. Viewport: **1440 × 1000**.

![Same browser-local patient episode after creating a reference.](screenshots/care-en-desktop.png)

## 7. assistant en desktop

Fixed help topics and local notes; no AI service.

Route: `#/assistant`. Language: **en**. Viewport: **1440 × 1000**.

![Fixed help topics and local notes; no AI service.](screenshots/assistant-en-desktop.png)

## 8. medicines en desktop

Retained educational medicine reference; not clinical validation.

Route: `#/medicines`. Language: **en**. Viewport: **1440 × 1000**.

![Retained educational medicine reference; not clinical validation.](screenshots/medicines-en-desktop.png)

## 9. community en desktop

Local structured feedback; no shared community dataset.

Route: `#/community`. Language: **en**. Viewport: **1440 × 1000**.

![Local structured feedback; no shared community dataset.](screenshots/community-en-desktop.png)

## 10. account en desktop

Workspace choices; no authentication.

Route: `#/account`. Language: **en**. Viewport: **1440 × 1000**.

![Workspace choices; no authentication.](screenshots/account-en-desktop.png)

## 11. pharmacies en desktop

Fictional assisted-access directory.

Route: `#/pharmacies`. Language: **en**. Viewport: **1440 × 1000**.

![Fictional assisted-access directory.](screenshots/pharmacies-en-desktop.png)

## 12. help en desktop

Help and storage/service limits.

Route: `#/help`. Language: **en**. Viewport: **1440 × 1000**.

![Help and storage/service limits.](screenshots/help-en-desktop.png)

## 13. pharmacist en desktop

Pharmacist role home and its guided journey.

Route: `#/pharmacist`. Language: **en**. Viewport: **1440 × 1000**.

![Pharmacist role home and its guided journey.](screenshots/pharmacist-en-desktop.png)

## 14. pharmacy en desktop

Local assisted-session desk.

Route: `#/pharmacy`. Language: **en**. Viewport: **1440 × 1000**.

![Local assisted-session desk.](screenshots/pharmacy-en-desktop.png)

## 15. staff en desktop

Facility staff home with the prepared QR walkthrough.

Route: `#/staff`. Language: **en**. Viewport: **1440 × 1000**.

![Facility staff home with the prepared QR walkthrough.](screenshots/staff-en-desktop.png)

## 16. verify en desktop

Prepared Riverbank record; arrival/evaluation actions are local frontend events.

Route: `#/verify?seed=arrival`. Language: **en**. Viewport: **1440 × 1400**.

![Prepared Riverbank record; arrival/evaluation actions are local frontend events.](screenshots/verify-en-desktop.png)

## 17. dashboard en desktop

Original programme workspace; activity belongs to this browser.

Route: `#/dashboard`. Language: **en**. Viewport: **1440 × 1000**.

![Original programme workspace; activity belongs to this browser.](screenshots/dashboard-en-desktop.png)

## 18. government en desktop

Explicitly seeded grouped concern signals; no real disease counts.

Route: `#/government?concern=fever&period=30&metric=share&area=dhaka`. Language: **en**. Viewport: **1440 × 1400**.

![Explicitly seeded grouped concern signals; no real disease counts.](screenshots/government-en-desktop.png)

## 19. government coverage en desktop

Seeded active/planned-site coverage.

Route: `#/government?tab=coverage&concern=fever&period=30&metric=share&area=dhaka`. Language: **en**. Viewport: **1440 × 1400**.

![Seeded active/planned-site coverage.](screenshots/government-coverage-en-desktop.png)

## 20. government outcomes en desktop

Seeded referral outcomes; attendance and evaluation remain distinct.

Route: `#/government?tab=outcomes&concern=fever&period=30&metric=share&area=dhaka`. Language: **en**. Viewport: **1440 × 1400**.

![Seeded referral outcomes; attendance and evaluation remain distinct.](screenshots/government-outcomes-en-desktop.png)

## 21. home bn desktop

Patient home, Bangla desktop.

Route: `#/`. Language: **bn**. Viewport: **1440 × 1000**.

![Patient home, Bangla desktop.](screenshots/home-bn-desktop.png)

## 22. home bn mobile

Patient home, Bangla phone viewport.

Route: `#/`. Language: **bn**. Viewport: **390 × 844**.

![Patient home, Bangla phone viewport.](screenshots/home-bn-mobile.png)
