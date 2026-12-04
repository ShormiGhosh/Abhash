# Abhash: User Workflows and Judges’ Walkthrough

Use this as a click-by-click rehearsal script for the current frontend. Button names below use the **English interface**; important Bangla equivalents appear at the end.

## Before you begin

1. From the project folder, run:

   ```powershell
   .\start-frontend.cmd
   ```

2. Open the address printed in the terminal. It is normally `http://127.0.0.1:3000/`; use the printed port if it differs. Keep the terminal open.
3. The site starts in Bangla. Click **EN** at the upper right to follow this script in English. Set the language before entering answers. Click **বাংলা** to switch back later.
4. Keep the demonstration in the **same browser tab**. Care records and referral lookups are browser-local; moving to another browser or device does not transfer them.
5. Locate the four role choices beneath the main header: **Patient**, **Pharmacist**, **Facility staff**, and **Government**. Each opens its associated home and navigation.
6. On a phone, use the **menu icon** beside the language button to reveal the role’s navigation. The four role choices remain visible without opening that menu.

**Presentation boundary:** this is a frontend walkthrough. Use the rehearsal inputs below rather than real personal information. Role choices do not sign anyone in. Government figures and the staff seed record are prepared demonstration data; they are not live case counts or clinical assessments.

### Suggested presentation order

| Order | Role | Suggested time | Main point to demonstrate |
|---|---|---|---|
| 1 | Patient | 5 minutes | Concern → confirmed answers → suitable care → reference → recovery or recorded arrival. |
| 2 | Pharmacist | 3 minutes | Consented assistance, printable instructions, and clearing a shared device. |
| 3 | Facility staff | 3 minutes | QR lookup, correct receiving facility, attendance, and separate evaluation. |
| 4 | Government | 4 minutes | Grouped concern signals, denominators, service coverage, and care outcomes. |

These are suggested rehearsal timings, not measured completion times. Exit an active guide before changing roles so the previous role’s guide does not remain on screen.

### Direct routes if you lose your place

Append the route to the preview’s base address. For example, `http://127.0.0.1:3000/#/staff` opens Staff Home on port 3000.

| Screen | Route |
|---|---|
| Patient Home | `#/` |
| Pharmacist Home | `#/pharmacist` |
| Assisted-session desk | `#/pharmacy` |
| Facility Staff Home | `#/staff` |
| Staff lookup | `#/verify` |
| Prepared staff lookup | `#/verify?seed=arrival` |
| Government signals | `#/government` |
| Government coverage | `#/government?tab=coverage` |
| Government outcomes | `#/government?tab=outcomes` |
| My Care | `#/care` |
| Privacy and reset | `#/help?topic=privacy` |

## 1. Patient workflow

**Story to tell:** “Someone has a concern and needs a practical next step. They can start without an account, compare suitable services, keep a reference, and find another plan if the first visit is blocked.”

### A. Start and confirm the concern

| Step | Click or enter | What should happen |
|---|---|---|
| 1 | Click **Patient** in the role selector. | The teal patient homepage opens. |
| 2 | Scroll to **Walk the complete journey** and click **Start guided journey**. | The cough pathway opens at consent. A guide bar offers **View all steps** and **Exit guide**. |
| 3 | Read the consent page. Check **I understand how my information is used and want to continue.** Then click **Continue**. | The first question opens. |
| 4 | In **Number of days**, enter **21**. Click **Continue**. | The daily-routine question opens. |
| 5 | Select **Not sure**. Click **Continue**. | The area question opens. |
| 6 | Set **Broad area** to **Khulna**. Click **Review the information**. | The confirmation page shows the concern, 21 days, unknown daily-routine impact, and Khulna. |
| 7 | Briefly point to **Edit answers**. If you use it, return through the questions and review again. Then click **Confirm information**. | The next-step page opens. |

**Explain:** “Unknown information stays unknown. The guide organises the journey; it does not diagnose the person from these answers.”

You can also start from the homepage by selecting **Cough & breathing** and clicking **Start a check**. For the second available pathway, choose **Fever concerns** and use **3 days** as the rehearsal input.

### B. Compare care and keep a reference

| Step | Click or enter | What should happen |
|---|---|---|
| 8 | Click **Compare services**. | The service comparison page opens for the confirmed episode. |
| 9 | Locate **Riverbank Care Centre**. Point out its listed fee and hours. | The service is listed with no service fee and hours **09:00–16:00** in the unchanged directory. |
| 10 | Check **Compare** on Riverbank Care Centre and **Evening Community Clinic**. Scroll to **Your comparison**. | A side-by-side table shows their listed fees, hours, availability, and estimated distances. |
| 11 | Click **Choose this service** on **Riverbank Care Centre**. | A referral page opens with a QR, destination, and readable reference ID. |
| 12 | Click **Copy reference ID** and retain the displayed `ABHASH-REF-…` code. | You have the actual referral ID for later staff lookup. Do not assume it is always `10001`. |
| 13 | Click **Save readable instructions**. | A text file downloads. |
| 14 | Leave **Hide concern on printed slip** checked. Click **Print the reference**. | The browser’s print preview opens with the concern hidden. Cancel the print dialog to resume the demonstration. |
| 15 | Click **Return to My Care**. | The journey summary and its current next action appear. |

**Explain:** “The person can keep readable instructions or paper. The reference is not a booking, and the provider’s hours and service must be confirmed before travel.”

### C. Recommended recovery branch: work prevents the visit

Show this **before recording attendance**, while the journey is still awaiting a visit.

1. In My Care, click **Visit support**. You can also use **I need help with the visit** if it is visible in Overview.
2. Under **What got in the way?**, select **Work or timing**.
3. Click **Find the next step**.
4. Read **First, check what has changed**. For this non-urgent rehearsal, click **Continue planning the visit**. If demonstrating an urgent concern instead, use **Changed / urgent concern**, which opens urgent-help information.
5. Click **Explore suitable support**.
6. Confirm that **Hours after 17:00** is checked. Locate **Evening Community Clinic**.
7. Click **Choose this service** on that clinic. A new referral ID appears.
8. Click **Return to My Care**, then **Timeline**.
9. Show that the **care ID stays the same**, while the history retains the earlier reference and its replacement.

**Explain:** “A blocked visit changes the plan, not the person’s entire care journey. The previous reference remains in the history.”

### D. Close the same patient journey through the receiving facility

This connects the patient demonstration to staff validation without substituting the separate staff seed record.

1. In My Care, click **Overview**, then **Open my reference**.
2. On the referral page, click **Explore facility confirmation**.
3. Check **Receiving facility**. It should match this reference’s destination: Riverbank Care Centre for the original plan, or Evening Community Clinic after the recovery branch.
4. Click **Record attendance**. The attendance action becomes disabled; evaluation is still not recorded.
5. Click **Record evaluation started**. Evaluation is now recorded separately.
6. Click **View patient timeline**, then **Timeline** if necessary, to show the event history.

**Explain:** “Reporting a visit, recording arrival, and recording evaluation are different events. None of these establishes a diagnosis or recovery.”

### Optional patient features

- **Self-report:** before facility confirmation, use **I attended · report only** in My Care. Show **Your visit is reported, not yet confirmed**. Do not present this as independent confirmation.
- **Device saving:** enable **Save on this device** in My Care if you want this personal summary retained after closing the tab. Leave it off during a shared-device rehearsal.
- **Follow-up note:** enable **Show a follow-up note**. Explain that it displays a note here; it does not send a message.
- **Telegram:** Patient Home includes **Telegram bot**. With the current empty bot configuration, it opens a coming-soon explanation and **Continue on the website**. Do not present it as an active bot yet.

## 2. Pharmacist workflow

**Story to tell:** “Someone without convenient app access can receive help at a pharmacy while keeping control of their answers and consent.”

| Step | Click or enter | What should happen |
|---|---|---|
| 1 | Exit any active guide, then click **Pharmacist** in the role selector. | The pharmacist homepage opens with assisted-session actions. |
| 2 | Under **Walk the complete journey**, click **Start guided journey**. | A cough session starts with **Neighbourhood Pharmacy** as the assisted-access point. |
| 3 | Point out **Assisted by: Neighbourhood Pharmacy**. Check the consent statement and click **Continue**. | The person’s consent starts the assisted intake. |
| 4 | Enter **21** days → **Continue**; choose **Not sure** → **Continue**; choose **Khulna** → **Review the information**. | The answers are shown for confirmation. |
| 5 | Click **Confirm information**, then **Compare services**. | Suitable listed services appear. |
| 6 | Click **Choose this service** on **Riverbank Care Centre**. | The assisted session receives its own referral. |
| 7 | Click **Save readable instructions** or **Print the reference**. Cancel print preview afterward if not printing. | The person can leave with readable instructions or a paper reference. |
| 8 | In the header, click **Assisted sessions**. On a phone, open the menu first. | The assisted-session desk opens. |
| 9 | Verify **Assisted-access point** is **Neighbourhood Pharmacy**. Find the current session under **Current assisted sessions**. | Only sessions for that selected assisted-access point are listed. |
| 10 | Click **Open / finish session** on the current row. | Its My Care page opens. |
| 11 | Click **Finish & clear this session**, then confirm with **Remove copy**. | This assisted episode, its references, and its event history are removed from the browser. The downloaded or printed copy remains. |
| 12 | Return to **Assisted sessions**. | The cleared session is no longer in the list. Other sessions, if present, remain. |

**Explain:** “The pharmacist helps with access and navigation; the system does not give the pharmacist a prescribing role. The shared-device copy is cleared after handing over the reference.”

**Alternative entry:** **Start an assisted session** on Pharmacist Home opens pathway selection first. Choose **Cough & breathing** there. **Open session desk** opens the same desk as the header’s **Assisted sessions** link.

## 3. Facility staff workflow

**Story to tell:** “The receiving facility opens the correct referral, records arrival once, and records evaluation as a separate action.”

### A. Reliable main presentation route

Use this route even if QR-image recognition is unavailable in the presentation browser.

| Step | Click or enter | What should happen |
|---|---|---|
| 1 | Exit any active guide, then click **Facility staff** in the role selector. | Staff Home displays a prepared QR and its readable seed token. |
| 2 | Point out the token **`ABHASH-SEED-STAFF-01`**. Optionally click **Download seed QR**. | The file `abhash-staff-seed-qr.png` downloads. |
| 3 | Click **Use the seed QR**. Alternatively, click **Start guided journey** under the staff journey section. | The receiving-facility lookup opens with the prepared Riverbank Care Centre record. |
| 4 | Point out **Receiving facility**, the generated referral ID, and the visible **Seeded walkthrough record** notice. | The record is clearly identified as prepared walkthrough data. |
| 5 | Click **Record attendance**. | The status becomes **Attendance confirmed** and the attendance button becomes disabled. |
| 6 | Point out that evaluation is still not recorded. Then click **Record evaluation started**. | The evaluation action becomes disabled and the separate event is recorded. |
| 7 | Click **View patient timeline**, then **Timeline** if needed. | The history contains separate attendance and evaluation events. |

**Explain:** “The QR finds a reference. It does not itself prove arrival, reveal a diagnosis, or authorize staff. This frontend demonstrates the receiving-facility and event sequence.”

The seed record is separate from the personal and pharmacy episodes. Reopening it reuses the same record; it does not create another arrival automatically.

### B. Show the actual QR-image input

1. On Staff Home, click **Download seed QR**.
2. Click **Open scan & validation**, or the header’s **Scan & validate**.
3. Set **Receiving facility** to **Riverbank Care Centre**.
4. Click **Choose or capture QR image** and select `abhash-staff-seed-qr.png`.
5. If this browser supports image recognition, the seed record opens. Continue with the attendance and evaluation actions above.
6. If a message says scanning is unsupported, use the guaranteed fallback: type **`ABHASH-SEED-STAFF-01`** into **Referral ID or QR reference**, then click **Find referral**. The same record opens.

Do not spend the presentation troubleshooting camera permissions. The image input depends on browser support; the readable code and seed button remain available.

### C. Optional staff exception demonstrations

Run these after the main path, or rehearse them separately because they change the record’s state.

| Demonstration | Exact actions | What to show |
|---|---|---|
| Wrong receiving facility | In **Scan & validate**, choose **Evening Community Clinic**, enter `ABHASH-SEED-STAFF-01`, and click **Find referral**. | The message says the reference belongs to another facility; confirmation actions are not shown. Restore **Riverbank Care Centre** and look up the code again. |
| Correction | Open **Correct an attendance entry** → **Correct this entry** → confirm **Record correction**. | Attendance returns to an unverified state. The correction is added to history rather than deleting earlier events. |
| Service unavailable | On the opened record, click **Service unavailable**. | The service outcome changes separately from any recorded arrival. Use **View patient timeline** → **Find another suitable service** → **Continue planning the visit** → **Explore suitable support** to compare an alternative. |

If the seed’s attendance or evaluation buttons are already disabled at the beginning, it was used earlier in this browser. Follow the reset procedure below before rehearsing a fresh arrival.

## 4. Government workflow

**Story to tell:** “A public-health user sees grouped concern signals and access gaps, then checks whether referrals lead to recorded attendance. They do not see individual patient records.”

### A. Start the guided reporting journey

1. Exit any active guide, then click **Government** in the role selector.
2. Point out the map and the selected-area summary. The initial signals view uses **Fever / mosquito-related concerns**, **Last 30 days**, and **Share of screened episodes**.
3. Click **Guided journey** beside the seeded-data note. This scrolls to **Walk the complete journey**.
4. Click **Start guided journey**. The page returns to the signals view with an active **1/3** guide bar.
5. On a phone, open **Reporting filters** to reveal the controls. They may already be expanded on desktop.

### B. Demonstrate the map and its figures

| Step | Click or enter | What should appear |
|---|---|---|
| 1 | Click the **Dhaka** map marker, or its name in the comparison table. | **312** concern reports among **1,200** screened episodes; **26%**. The signal is higher/red in share mode. |
| 2 | Click **Khulna**. | **96** fever-related concern reports among **640** screened episodes; **15%**. The selection, details, and highlighted table row change. |
| 3 | In **Concern pathway**, choose **Cough & breathing concerns**. | Khulna changes to **128 / 640**, or **20%**. |
| 4 | In **Map colour represents**, choose **Concern volume**. | Khulna’s count of 128 is in the elevated volume band. The colour now represents counts rather than the previous share. |
| 5 | Click **Mark for human review**. | The button changes to **Added to review list**. The note says no alert has been sent. |

**Explain:** “Volume and proportion answer different questions. A red signal is a display category for reported concerns, not a confirmed disease count, clinical severity assessment, or outbreak declaration.”

Map markers are also keyboard accessible: focus an area and press **Enter** or **Space**. The readable division buttons below the map and the comparison table offer other ways to select an area. On phones, use these buttons rather than relying on small map labels.

### C. Show small-group protection and export

1. Keep **Cough & breathing concerns** selected.
2. Change **Observation period** to **Last 7 days**.
3. Select **Sylhet** on the map or in the table.
4. Show **Small group protected** and **Protected** instead of the concern count or share. The national concern total and share below the map are protected too.
5. Click **Export grouped report** inside the reporting filters. A CSV downloads.
6. If useful, open the CSV and point out that the Sylhet concern fields contain **protected**, rather than exposing the hidden figure. It contains grouped rows, not patient IDs.

**Explain:** “The walkthrough hides small groups and complementary totals. This demonstrates a reporting rule; it is not a claim of certified real-world anonymity.”

### D. Compare service coverage

1. In the active guide bar, click **Next step**. This opens **Service coverage** at guide step **2/3**. You can also use the header or reporting tab with that name.
2. Select **Dhaka**.
3. Show **18 active access points**, **24 planned access points**, and **75%** coverage.
4. Select **Sylhet** to show a coverage gap: **4 / 9**, approximately **44%**.
5. Point out the legend: in this view, red means **a service-coverage gap**, not disease severity.

The guide’s Next buttons can restore default filters; check the selected period/pathway when explaining any figure.

### E. Review care outcomes

1. Click **Next step** in the guide bar to open **Care outcomes** at **3/3**.
2. Open **Reporting filters** if necessary and set **Observation period** to **Last 30 days**.
3. Show the prepared referral cohort:

   | Outcome | Displayed count |
   |---|---:|
   | Eligible referred episodes | 1,475 |
   | Attendance recorded | 896 |
   | Self-reported only | 179 |
   | Awaiting / unresolved | 400 |

4. Point out the rounded attendance rate: **61%** of eligible referred episodes.
5. Scroll to **What keeps a visit from happening?** Show work/timing, cost/travel, unavailable service, and other barriers. Its breakdown uses a **separate group of 100 prepared blocked journeys**, not the 1,475-episode referral denominator.
6. Click **Finish guide** in the guide bar.

**Explain:** “The dashboard distinguishes recorded attendance, self-report, and unresolved outcomes. Unknown does not automatically mean a missed visit. These government figures are seeded aggregates and do not update when we scan the staff QR.”

## Reset between rehearsals

Use this only when you want to remove the current browser’s rehearsal records. Do not reset between the patient referral and its staff handoff.

1. Click **Exit guide** or **Finish guide** if a guide is active.
2. Use the footer’s **Privacy & storage** link, or open `#/help?topic=privacy`.
3. Click **Clear browser records**.
4. Confirm **Clear records** in the dialog. Choose **Keep it** instead if you do not want deletion.
5. Reload the page to clear the in-memory question drafts and local government review flags as well.
6. Select the role you want to rehearse. The language preference remains.

The government’s prepared aggregate figures remain available after this reset. Printed and downloaded files are not removed.

## Common rehearsal problems

| What you see | What to do |
|---|---|
| A staff record cannot be found | Stay in the same browser tab. For the independent staff rehearsal, use `ABHASH-SEED-STAFF-01` with Riverbank Care Centre. For the patient handoff, use that patient’s actual copied referral ID. |
| Care lookup rejects a code | My Care expects an `ABHASH-CARE-…` care ID. Staff lookup expects an `ABHASH-REF-…` referral ID or the seed token. These are different identifiers. |
| An attendance button is already disabled | That arrival was already recorded. Demonstrate that duplicate counting is prevented, or reset before a fresh rehearsal. |
| The map filters are missing | Expand **Reporting filters**. |
| A guide from the previous role is still visible | Click **Exit guide**, then start the selected role’s own journey. |
| No suitable service is shown | For the scripted path, select Khulna, clear extra preferences, and use the unchanged directory. A previous local directory edit can affect eligibility; reset before rehearsing if needed. |
| A provider button says Start a check instead of Choose this service | You opened the directory before completing intake. Complete consent, answers, confirmation, and **Compare services** first. |
| A download or print window interrupts the presentation | Wait for the download, or cancel the browser print dialog to return to the current screen. |

## Key Bangla button labels

| English label used in this guide | Bangla interface label |
|---|---|
| Patient | রোগী |
| Pharmacist | ফার্মাসিস্ট |
| Facility staff | কেন্দ্রের কর্মী |
| Government | সরকারি পর্যবেক্ষক |
| Start guided journey | নির্দেশিত যাত্রা শুরু |
| Continue | এগিয়ে যান |
| Review the information | তথ্য মিলিয়ে দেখুন |
| Confirm information | তথ্য নিশ্চিত করুন |
| Compare services | সেবা তুলনা করুন |
| Choose this service | এই সেবা বাছুন |
| Return to My Care | আমার সেবায় ফিরুন |
| Visit support | যাওয়ার সহায়তা |
| Timeline | ঘটনাক্রম |
| Find the next step | পরের ধাপ খুঁজুন |
| Continue planning the visit | যাওয়ার পরিকল্পনায় এগিয়ে যান |
| Explore suitable support | উপযোগী সহায়তা দেখুন |
| Assisted sessions | সহায়তাপ্রাপ্ত সেশন |
| Open / finish session | খুলুন / সেশন শেষ করুন |
| Finish & clear this session | শেষ করে সেশন মুছুন |
| Use the seed QR | প্রস্তুত কিউআর ব্যবহার করুন |
| Download seed QR | প্রস্তুত কিউআর ডাউনলোড |
| Scan & validate | স্ক্যান ও যাচাই |
| Find referral | রেফারেল খুঁজুন |
| Record attendance | উপস্থিতি নথিভুক্ত করুন |
| Record evaluation started | মূল্যায়ন শুরু নথিভুক্ত |
| Reporting filters | প্রতিবেদনের ফিল্টার |
| Service coverage | সেবার বিস্তৃতি |
| Care outcomes | সেবাযাত্রার ফল |
| Export grouped report | সম্মিলিত প্রতিবেদন ডাউনলোড |
| Next step | পরের ধাপ |
| Finish guide | নির্দেশনা শেষ করুন |
| Clear browser records | ব্রাউজারের তথ্য মুছুন |

## Final checklist before the judges arrive

- [ ] Open the launcher’s printed URL and set the presentation language.
- [ ] Rehearse consent → three answers → comparison → reference once.
- [ ] Confirm the blocked-visit branch opens Evening Community Clinic without changing the care ID.
- [ ] Download the staff QR and keep its readable seed token ready.
- [ ] Practice manual lookup in case image scanning is unavailable.
- [ ] Reset after practice if a fresh staff arrival is needed.
- [ ] Check the government map’s pathway, period, and colour metric before quoting a figure.
- [ ] Explain seeded reporting, browser-local actions, and separate attendance/evaluation accurately.
