---
name: Abhash
description: A clear next step through a connected blue-and-jade care journey.
colors:
  primary: "#173d8f"
  primary-hover: "#123377"
  secondary: "#147d68"
  route-highlight: "#a0efd4"
  pale-blue: "#edf3ff"
  canvas: "#eef3fb"
  heading-surface: "#e1eaf8"
  surface: "#ffffff"
  ink: "#172b43"
  muted: "#3f5369"
  line: "#c4d1e0"
  field-border: "#8095b0"
  focus: "#2464c8"
  info-surface: "#eaf1fc"
  info-ink: "#183b78"
  success-surface: "#e0f3e9"
  success-ink: "#13583f"
  warning-surface: "#fff0cf"
  warning-ink: "#744100"
  error-surface: "#fff0ec"
  error-ink: "#8e2018"
  error: "#b42318"
  cover-background: "#c8ebe4"
  cover-ink: "#153e39"
  cover-emphasis: "#126a5c"
  cover-action: "#164e45"
typography:
  display:
    fontFamily: "Manrope, 'Noto Sans Bengali', sans-serif"
    fontSize: "clamp(2.8rem,4.8vw,4.4rem)"
    fontWeight: 700
    lineHeight: 1.08
    letterSpacing: "-0.035em"
  headline:
    fontFamily: "Manrope, 'Noto Sans Bengali', sans-serif"
    fontSize: "clamp(1.85rem,4vw,3.15rem)"
    fontWeight: 700
    lineHeight: 1.25
    letterSpacing: "-0.025em"
  section:
    fontFamily: "Manrope, 'Noto Sans Bengali', sans-serif"
    fontSize: "clamp(1.3rem,2.4vw,1.8rem)"
    fontWeight: 700
    lineHeight: 1.25
    letterSpacing: "-0.025em"
  body:
    fontFamily: "Manrope, 'Noto Sans Bengali', sans-serif"
    fontSize: "18px"
    lineHeight: 1.75
  body-bn:
    fontFamily: "'Noto Sans Bengali', Manrope, sans-serif"
    fontSize: "19px"
    lineHeight: 1.85
  label:
    fontSize: "1rem"
    fontWeight: 700
  caption:
    fontSize: "1rem"
rounded:
  selector: ".5rem"
  field: ".75rem"
  box: "1rem"
spacing:
  half: ".5rem"
  three-quarter: ".75rem"
  one: "1rem"
  one-and-half: "1.5rem"
  two: "2rem"
  three: "3rem"
  four: "4rem"
components:
  cover-primary:
    backgroundColor: "{colors.cover-action}"
    textColor: "{colors.surface}"
    rounded: "{rounded.field}"
    padding: ".7rem 1.15rem"
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.surface}"
    rounded: "{rounded.field}"
    padding: ".7rem 1.15rem"
  button-primary-hover:
    backgroundColor: "{colors.primary-hover}"
  button-outline:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    rounded: "{rounded.field}"
    padding: ".7rem 1.15rem"
  button-ghost:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    rounded: "{rounded.field}"
    padding: ".7rem 1.15rem"
  input:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.field}"
    padding: ".7rem .85rem"
  panel:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.box}"
    padding: "2rem"
  badge:
    backgroundColor: "#eaf0f8"
    textColor: "#294264"
    rounded: "{rounded.selector}"
    padding: ".35rem .65rem"
  page-heading:
    backgroundColor: "{colors.heading-surface}"
    rounded: "{rounded.box}"
    padding: "1.25rem 1.5rem"
  route-station:
    backgroundColor: "#e1eee9"
    rounded: "{rounded.box}"
    width: "112px"
    height: "112px"
  route-station-selected:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.primary}"
  story-detail:
    backgroundColor: "#eaf0fb"
    rounded: "{rounded.box}"
    padding: "2rem"
---
# Design System: Abhash

## Overview

**Creative North Star: "The Connected Care Route"**

The care route is the organizing metaphor: a teal home cover, connected stations, a visible recovery turn and a portable reference. Blue carries navigation and task actions; jade signals support and continuity. Compact task pages and denser staff workspaces share the same rounded surfaces, typography and crisp rules.

Bangla comes first, with equivalent English. Local Manrope and Noto Sans Bengali fonts, original native SVG route geometry and eight distinct licensed Storyset Amico care illustrations make care approachable. Semantically matched scenes accompany task headings and empty states; a visible medical pattern adds texture behind the functional surfaces. Motion acknowledges a choice; the route never depends on a decorative animation. Public copy uses direct care and task language in both scripts, without repeated mockup badges. Clinical, storage and service-verification limits remain clear at decisions and in Help; attendance and evaluation stay distinct.

**Key Characteristics:**
- Deep blue navigation and task actions, jade support and recovery.
- Rounded white surfaces on a cool canvas with visible rules.
- Bilingual text with language-specific size and leading.
- Action-driven connected route, compact tasks and portable reference.
- Eight distinct palette-matched care scenes, a `.15` medical pattern with very light paper grain, with functional Lucide icons.
- A localized pale-teal home cover with dark green actions and a three-step interactive preview.

### Pinned direction contract

THESIS: A care route that remains understandable when the first plan fails.

OWN-WORLD: Deep blue #173D8F, jade #147D68, pale blue #EDF3FF, white surfaces, ink #172B43. Manrope and Noto Sans Bengali. Rounded 16px surfaces, crisp rules, consistent Lucide line icons and a continuous route connector.

STORY: Choose a concern, confirm a fictional intake, compare suitable sample care, keep a reference and see attendance confirmed separately from evaluation.

FIRST VIEWPORT: A concise full-width introduction with two working concern choices and a clear start action; the connected demonstration route occupies the next region. Compact headers replace large illustrations on task pages.

FORM: seed: none (pinned). The user locked “a blue-and-jade care-route map, with a working concern selector and an interactive journey connecting intake, suitable care, referral, recovery, and attendance.” Implementation is code-led with native SVG geometry, not raster compositions.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance

### Approved illustration extension

The pinned contract above is historical. The user subsequently approved a sitewide illustration extension, then explicitly corrected its initial reuse of one DrawKit cover into a requirement for at least five or six distinct palette-matched care compositions and a more visible solid medical pattern and roadmap. The current build uses eight distinct Storyset Amico SVGs and a solid-colour neighbourhood. These approved additions supersede the earlier compact-header illustration restriction while preserving the blue-and-jade route identity, task clarity and working concern selector. That version paired the home headline with a three-clinician Doctors scene; its cover treatment is retained here as history and superseded by the approved teal cover below. The route remains interactive.

### Approved home-cover exception

The user explicitly approved returning the home cover toward the earlier bold teal interactive variant. Pale teal, dark green ink and action colors apply only to this introduction; the blue-and-jade global palette, eight existing scenes and remaining site keep their incumbent treatment. This supersedes the previous blue home-cover record, including the earlier port-3000 preview, rather than redefining the global world. The cover pairs its introduction and concern choices with three real preview buttons that update artwork and a destination action. Phone ordering keeps both primary actions before the preview. No new illustration assets or font families were introduced.

### Source of record

This is a focused merge for the approved home-cover exception. The final home-cover block and [home-cover.js](frontend-mockup/home-cover.js), imported and bound by [pages.js](frontend-mockup/pages.js), govern the cover. Cover screenshots are recorded under `.artifacts/teal-cover-review/cover-{en,bn}-{390,1440}-stage{0,1,2}.png`, alongside matching full-home captures. Normative values are extracted from [tools/ui/styles.css](tools/ui/styles.css), compiled to [frontend-mockup/assets/design.css](frontend-mockup/assets/design.css). Interaction samples are [pages.js](frontend-mockup/pages.js), [core.js](frontend-mockup/core.js) and [app.js](frontend-mockup/app.js). Durable product commitments come from [PRODUCT.md](PRODUCT.md); font, icon and asset provenance is in [ATTRIBUTION.md](frontend-mockup/docs/ATTRIBUTION.md). The pinned contract above is retained verbatim as history; the approved extension and current source facts govern the additions. Illustration composition and route selection are in [illustrations.js](frontend-mockup/illustrations.js); the illustration notice is [NOTICE.md](frontend-mockup/assets/illustrations/NOTICE.md). Sidecar tonal ramps are derived preview metadata, not additional shipped color tokens. Observed implementation behavior below records the finished CSS; it does not claim a final review verdict.

## Colors

Blue carries direction and commitment; jade and pale green carry support, recovery and completion. Cool white and blue-tinted surfaces keep the route legible.

### Primary

- **Route blue:** brand, main actions, selected stations, current navigation and programme figures. The darker hover token confirms interaction.
- **Pale blue:** checked answer backgrounds and quiet route context; stronger information surfaces use their own ink pairing.

### Secondary

- **Care jade:** support, timeline markers, recovery selections and completion indicators.
- **Route highlight:** light mint words and actions against blue next-action surfaces; the earlier blue introduction is historical.
- **Home-cover teal family:** the cover-background, cover-ink, cover-emphasis and cover-action tokens apply only to the approved home introduction. Pale teal carries the field, dark green carries readable copy and the primary action, and the stronger teal emphasizes the final headline phrase. Global primary and secondary tokens remain unchanged.

### Neutral

- **Cool canvas / white surface:** page field and task containers. The canvas token records the body background actually painted by the stylesheet. The older `--canvas: #f6f8fc` CSS variable remains available for other uses; it no longer determines the body colour.
- **Heading surface:** the stronger blue-tinted panel behind shared page introductions.
- **Ink / muted:** primary information and supporting prose.
- **Rule / field border:** container separation and stronger interactive field boundaries.
- **Focus blue:** the consistent visible keyboard outline.

### Status

Success, warning and error pair their own light surface with darker text. Verified badges use a green pair; blocked and self-reported badges use amber; declined, cancelled and replaced use neutral gray. Text and a line icon accompany status colors. Error action buttons use the daisyUI error token rather than the pale error notice surface.

**The Connected Route Rule.** Keep concern, intake, suitable care, reference, recovery and attendance understandable as one journey.

## Typography

**Display and English body:** Manrope, with Noto Sans Bengali and sans-serif fallbacks. **Bangla body:** Noto Sans Bengali, then Manrope and sans-serif. Both variable fonts are served locally with swap loading.

The shared sans-serif voice is direct and calm. There is no separate mono family; references and metric figures use the existing typeface, with tabular numerals on times and programme figures.

### Hierarchy

- **Display:** the English home headline uses the frontmatter display role and a `600px` maximum measure. Bangla uses `clamp(2.6rem,4.2vw,3.75rem)`, `1.4` leading and `-.025em` tracking. At the `1023px` breakpoint English becomes `3.2rem`; at the phone breakpoint English is `2.65rem / 1.15` and Bangla is `2.5rem / 1.42`. The earlier blue-cover scales are superseded only for this cover.
- **Headline:** ordinary page headings use the frontmatter headline role. Task headings use `clamp(1.7rem,3vw,2.5rem)`; phones use `1.85rem` page headings and `1.65rem` task headings.
- **Section / title:** the section role is the reused h2 scale; h3 is `1.1rem`. Headings are balanced, weight 700; Bangla heading leading is `1.45` with `-.015em` tracking.
- **Body:** language-specific body roles are the base. Paragraphs generally stop at `72ch`; task introductions use `65ch` and empty states `45ch`.
- **Label / caption:** screen text has a `1rem` (16px) floor, including supporting copy, status badges, table headings and footnotes. Labels and buttons use weight 700; navigation and redirect links use weight 750, with ordinary reading links also underlined. Inputs use `1.0625rem` (17px). These sizes remain readable on phones; print keeps its separate point sizes.

**The Two Scripts Rule.** Use the language-specific body settings and heading leading; allow Bangla labels and actions to wrap.

## Layout

The main measure is `76rem`, centered in a container with `3rem` total horizontal subtraction. Content pages use `3rem 4rem` block padding; task content is capped at `52rem`, narrow reading content at `54rem`, and referral content at `66rem`. Recurring gaps and padding follow the extracted half-rem through four-rem steps, with component-specific values where needed.

Desktop task and service content combines two-column layouts, a facility finder with a `270px` sticky filter column, and three-column medicine cards. Staff metrics use three columns or four in the programme variant. Tables have an internal scrolling wrapper and a `470px` minimum width (`450px` on phones).

- **At 1440px and above:** the prior home introduction gains block padding; the final teal-cover rule overrides that with `3rem 3.5rem` block padding (`2rem 2.5rem` on phones).
- **At 1050px and below:** medicines become two columns, the finder filter column becomes `230px`, while header navigation uses the separate-row rule below. The teal cover uses the later `1023px` and phone rules below.
- **At 1023px and below:** the teal cover changes from `1.08fr .92fr` with a `5rem` gap to equal columns with a `2.5rem` gap; the neighbourhood copy and diagram stack.
- **At 767px and below:** container subtraction becomes `2rem`; navigation is a toggled panel beneath the `76px` header, followed by a two-column role selector. Major two-column layouts stack, medicine cards become one column, finder filters become a static single column, and the four-metric variant becomes two columns. Panels use `1.3rem` padding; actions wrap or expand according to their task. The home cover stacks with a `2rem` gap: headline, introduction, concern choices, primary and assisted actions, guest copy, then preview. Its artwork is `220px`, compared with `250px` on desktop; the preview is capped at `440px` on phones and `470px` otherwise. Shared page headings keep copy beside an `82px` scene; task headings use `70px`.

Reading sections, journey explanations and operational notes use opaque white surfaces with full borders to separate text from the medical pattern. These reading surfaces have `1.75rem` padding, reduced to `1.25rem` on phones. Filter controls, disclosures and metrics have their own bounded surfaces. Telegram guidance uses a pale teal panel with dark green copy. Keep the medical pattern at `.15`; readability comes from clear foreground surfaces and stronger text contrast.

Government reporting offers eight readable division buttons alongside the map and table; selecting any representation updates the same area details. SVG labels use 20px source type on larger screens. On phones, labels inside the scaled map are hidden in favor of the full-size buttons. Three equal-width reporting tabs wrap their text, and the disclosure uses a compact icon/text layout so the map and selected summary still enter the first viewport.

The route overview changes from four horizontal stations to a single vertical sequence on phones. Its connector is an `8px` line at `left:36px`, with `80px` rounded illustration tiles and station labels beside them. Desktop stations use `112px` square tiles with `100px` artwork and an `8px` horizontal connector; phone artwork is `72px`. The story detail uses a small scene beside its copy; on phones its scene column is `72px` and the recovery control spans the row beneath. The care timeline is also a vertical task pattern. The teal cover concern choices form a wrapping flex row; both actions follow them before the preview. Pharmacy rows use a `36px minmax(0,1fr)` grid with their action below the details. Medicine categories follow the item heading as trailing metadata.

The body repeats the `560px × 440px` medical-pattern tile. Its group opacity is `.15`. The large medical outline clusters at the left and right edges were removed at the user’s request. The small repeating pattern remains at 15% visibility. A local Paper Fibers texture is restricted to the corners by a four-part radial mask. Its CSS layer opacity is `.22` on desktop and `.16` on phones; the PNG itself is translucent, keeping the visible grain very light. Body grain sits below content in an isolated stacking context; cover grain sits below its content container. Both decorative layers ignore pointer events and are omitted from print. Asset notices identify Lucide and the separately licensed Paper Fibers source; source provenance remains in the repository notices; public credit text is removed at the owner’s request. The sitewide connected-path background layers have been removed at the user’s request; the main view has no path background on desktop or phones. Medical-pattern opacity is controlled by the group opacity on line 2 of `frontend-mockup/assets/medical-pattern.svg`. Shared page introductions use a blue-tinted panel with box-radius corners and `1.25rem 1.5rem` padding, reduced to `1rem` on phones.

### Paper layout

Referral printing uses A4 with `15mm` page margins, white paper, dark text and a `12pt` body. Header, footer, announcer, page introduction, screen actions, decorative scenes and neighbourhood are hidden. The print body background overrides the medical pattern with white. The referral layout becomes a single block; the ticket is capped at `135mm`, avoids internal page breaks and has no shadow. QR output is `45mm` square and privacy copy is `9pt`. The privacy print class hides the concern; print-only instructions become visible.

## Elevation & Depth

Most surfaces are flat: daisyUI theme depth and noise are zero, buttons and fields remove box shadows, and white or tinted containers use crisp one-pixel rules. Two localized soft shadows provide a paper cue and temporary menu separation.

### Shadow Vocabulary

- **Sample reference ticket:** `0 18px 30px -22px #24554780`; paired with a `rotate(-2deg)` paper gesture on larger screens. The rotation is removed on phones.
- **Mobile navigation:** `0 14px 22px -18px #18355f66`; a temporary panel below the header.

**The Quiet Surface Rule.** Use borders and tonal surfaces for ordinary task containers; reserve the two observed shadows for the sample ticket and mobile navigation.

## Shapes

The theme uses a half-rem selector radius, three-quarter-rem field radius and one-rem box radius. Authored panels, task surfaces, facility rows, reference tickets and chat containers use gently rounded `16px` corners. Inputs, answer options and notices use `12px`; small availability labels use `6px`. Rounded square illustration tiles mark the home route; circular numbered instructions remain functional task markers. The illustrative support ticket uses `18px` corners; brand geometry uses its existing compact rounded square.

The teal home cover has rounded lower corners (`32px`, or `24px` on phones); its preview places existing artwork over a pale shaped field with decorative dashed care orbits and two Lucide icon tiles.

Rules are generally `1px` solid. The home roadmap uses continuous `8px` connectors and `2px` tile borders. Lucide icons are SVG lines, ordinarily `1.25rem` at stroke width `1.8`, with round joins and caps. Native SVG route geometry and CSS connectors carry the visual metaphor alongside licensed transparent care artwork. Original medical-pattern SVG strokes use route blue at `.15` group opacity on a repeating `560px × 440px` tile. It remains behind readable surfaces; functional icons retain the established Lucide line vocabulary.

## Components

### Buttons

Confident, wrapping actions use the field radius, a `48px` minimum height, `.7rem 1.15rem` padding, `1rem` type and weight 700. Primary actions use route blue and white; outline actions retain a visible rule and ink text; ghost actions remove the resting border and background. The smaller variant has a `40px` minimum height. The teal cover primary and assisted actions have a `50px` minimum; its concern choices have a `48px` minimum. The cover primary uses cover-action and white, with a darker `#103c35` hover; the assisted action uses a quiet pale surface. The pinned `44px` control goal is a target, not a claim that every compact variant reaches it.

Hover lifts ordinary buttons by `1px`; active scales to `.985`. Background and transform transitions last `.18s ease-out`. Primary hover uses its darker blue token. All controls inherit the global `3px` focus outline with `4px` offset. Disabled buttons use a not-allowed cursor, an opaque neutral surface and dark muted text so the unavailable action remains readable.

### Inputs / Fields

White full-width fields have the stronger field border, field radius, `48px` minimum height, `.7rem .85rem` padding and `1rem / 1.5` type. Textareas begin at `92px`; selects reserve `2.2rem` at the end. Placeholder ink is `#5a6d83`. Field labels are a small grid with `.5rem` gap; helper copy drops to normal weight. Error notices are separate visible messages rather than a documented custom invalid-field style.

### Badges / Notices

Badges wrap at `30px` minimum height with `.35rem .65rem` padding, `.75rem` type and an optional small SVG icon. Status variants preserve their textual meaning. Notices pair an icon with content in a rounded tinted surface; the error and success variants change both background and text. Status badges communicate information rather than acting as selectable filters.

### Cards / Containers

White task and general panels use the box radius, a line border and `2rem` padding. Facility rows use `1.7rem`; medicine cards use `1.5rem` and `12px` corners. Ordinary cards do not acquire a drop shadow on hover. The referral ticket is a printable container with its own stronger blue-gray border, readable ID and QR.

### Navigation

The project identity uses the user-supplied teal heart-embrace logo from `assets/brand/abhash-logo.png`, preserving the original PNG colours and transparency. It replaces the earlier route glyph in the shared header, sits beside the footer wordmark, and appears on printable referral slips. The same PNG is the browser and touch icon. Header display is `64px × 48px` on desktop and `36px × 36px` on phones with `object-fit:contain`; footer display is `64px × 48px`, and reference branding uses `48px × 36px`. The adjacent wordmark or home link labels the brand, so repeated logo images have empty alternative text. Do not use decorative scene rules to hide the referral logo in print.

The wide desktop header uses a three-column grid (brand, centered navigation, language/workspace controls), an `88rem` maximum width, `2rem` side gutters and a `96px` minimum height. Navigation gaps scale from `1.5rem` to `2.5rem`; link text stays on one line at `1rem`, with a `48px` minimum height and weight 750. From `768px` through `1180px`, navigation occupies a full-width second row beneath the brand and controls; the active page gains blue text and a `3px` underline. The mobile menu button updates `aria-expanded` and reveals the panel. Language switching stays accessible in the header; staff routes substitute operational navigation while retaining the shell. A focus-revealed skip link targets the main content; route navigation moves focus to that main region after initial load.

### Connected Route / Concern Selector

The two cover concern buttons use `aria-pressed`; choosing one changes the start action's route and the preview context. The selected concern becomes dark teal with white text. Four station buttons address a shared story detail, while a separate recovery button exposes the blocked-visit turn. Selection changes `aria-pressed`, replaces the heading, prose and detail illustration, and announces the heading. The four station scenes are Online doctor, Doctors, Medical prescription and Medical care; the blocked-visit detail switches to Pharmacist. Selected station tiles turn white with a blue border and scale to `1.05`; recovery selection fills jade.

Station transitions last `.2s ease-out`. Motion is action-driven with no looping animation. Reduced-motion preference removes animations and transitions, turns smooth scrolling off and suppresses station transforms. The generic button hover/active transforms remain discrete state changes in the source; no additional motion behavior is claimed.

### Interactive Home Cover

Three native step buttons preview guided questions, suitable care and a portable reference. They retain `aria-pressed`, keyboard focus and live announcements. Selecting a step preserves the chosen concern, changes the illustration and updates the destination action: concern-specific screening, facilities filtered by the same concern, then `#/care` for the person’s own records. The first scene is Online doctor for cough or Medical care for fever; the second is Doctors and the third Medical prescription. The main start action remains concern-specific screening.

Preview rows use a pale surface, `12px` corners and `73px` minimum height (`72px` on phones). The selected row becomes white with a `2px` green border and compensated padding; hover shifts `3px` left over `.16s ease-out`. New scenes arrive once over `.22s ease-out`, from `.82` opacity and `3px` below. Reduced motion removes animations and transitions, smooth scrolling and the preview hover transform. Decorative route SVGs and orbit icons are hidden from assistive technology; the real buttons remain independent of the artwork.

### Care Scenes / Connected Neighbourhood

Care artwork is decorative and local. Eight distinct Storyset / Freepik Amico SVGs supply Doctors, Online doctor, Medical prescription, Medicine, Hospital patient, Medical care, Pharmacist and Health professional team compositions. Original purple accents are recoloured directly in the vector source to route blue or care jade and the dark ink is matched to the interface; original skin tones are retained. There are no CSS tint filters or crops of one illustration. Each SVG embeds source-page and original-file URLs, a source SHA256 hash, license and adaptation metadata. The owner requested removal of rendered credit text, including the Help block. Repository source records and embedded asset metadata remain intact. The [asset notice](frontend-mockup/assets/illustrations/NOTICE.md) and [attribution](frontend-mockup/docs/ATTRIBUTION.md) carry provenance and usage restrictions. The earlier DrawKit cover PNG remains an unused historical asset with its notice retained.

Shared heading rendering selects semantic artwork by route: Online doctor for screening and assistance, Doctors for facilities, verification and account access, Medical care for the care overview and help, Medical prescription for referrals, Medicine for the library, Pharmacist for assisted-access and pharmacy work, and Health professional team for dashboard and community. Unmapped headings fall back to Doctors. The same helper supplies empty states, care entry and next steps, non-urgent guidance, scanning support and expanded medicine cautions. The home cover switches existing scenes as described above; assisted support uses Pharmacist, and the primary care next-action surface uses Hospital patient. Each decorative wrapper has `aria-hidden="true"`; its image has empty alternative text, fixed `500 × 500` dimensions, asynchronous decoding and lazy loading except the home cover, which uses eager default loading with `fetchpriority="high"`. Scenes have no pointer interaction. Keep actionable controls and functional Lucide icons separate from decorative artwork.

Desktop shared page scenes are `190px` wide, with compact task scenes `85px`; phone limits are recorded in Layout. Assisted-support artwork is `230px` wide on desktop and `200px` on phones, in a separate flex-flow region above its sample ticket without absolute overlap. The original SVG/CSS neighbourhood is a flat illustrated guide, not a geographic map: three links lead to self-use screening, assisted access and suitable-care comparison. Its solid green field (`#cfe8dd`) carries `18px` main roads and an `8px` secondary road; the map container has no shadow. Three equal grid columns align the houses and equal-width label boxes on shared horizontal baselines. Every house has the same triangular roof, with the middle roof in jade. The rounded tree shapes are removed; the care illustration is centered below the houses. Longer translated labels determine a shared label-row height without shrinking text. Building hover or keyboard focus lifts by `5px` over `.2s ease-out`, suppressed for reduced motion. All scenes, the neighbourhood and medical pattern disappear when printing.

### Supporting Library Patterns

The build also uses daisyUI steps, vertical timeline, tabs, tables, native modal dialogs and chat bubbles. Confirmation dialogs use a labeled heading, keep action and destructive confirmation. Incoming chat uses a pale surface and outgoing chat uses blue. These patterns inherit the same palette, fields, focus and type rather than forming a separate identity.

## Do's and Don'ts

### Do:
- **Do** preserve the global blue-and-jade route identity, the approved teal home-cover exception and the working concern selector.
- **Do** keep one primary action per task region and urgent help reachable.
- **Do** keep concern selection intact across cover preview steps and keep both cover actions before the preview on phones.
- **Do** use labeled status text with icons so color does not carry attendance meaning alone.
- **Do** keep Bangla and English equivalent and retain the visible keyboard focus treatment.
- **Do** retain a readable reference alongside the QR code and the dedicated paper layout.
- **Do** preserve repository source records and embedded asset metadata, decorative semantics and phone ordering with the start controls above hero art.
- **Do** keep the medical pattern visible behind readable surfaces and the neighbourhood labeled as an illustrated guide rather than a geographic map.

### Don't:
- **Don't** replace the connected care journey with unrelated illustrations or decorative looping motion.
- **Don't** present a self-report as independent attendance confirmation, or attendance as evaluation.
- **Don't** require an account, exact location or a smartphone for basic navigation.
- **Don't** use the fictional sample visuals or numbers as evidence of a live service or measured result.


### Public-facing language and records

**The Clear Task Language Rule.** Use equivalent public task language in both scripts, keep source/credit text out of rendered pages, show only local activity in metrics, and preserve truthful clinical, service and storage limits.

The approved copy pass removes sample/example/prototype labels and their Bangla equivalents from rendered pages, action labels, accessibility names and metadata. The footer contains brand and navigation links, including About Abhash. Artwork/source credits and their explanatory descriptions have been removed from rendered pages in both languages at the owner’s request. Help links for privacy, About and Telegram open the requested section; the older credits URL opens About without a credit block. Public labels name the task: Start a check, Compare services, Confirm information and Record attendance.

Intake uses manual answers and informed consent; QA scenarios remain URL-addressable but have no public selector or answer-fill shortcuts. Home reference actions open My Care and never manufacture an episode. The empty referral page offers My Care or a new check. The guide uses topic-based explanations and clearly labelled private notes, without implying medical interpretation or an AI service.

Programme totals use only browser-recorded journeys, starting at zero; the seeded 100-episode cohort is no longer displayed. Community priorities show only the person’s local response. Legacy vote seeds are removed while preserving an existing response. This presentation change does not create clinical approval, live directory verification, authentication, booking, messaging or a backend. Directory cards say “Listed as available” and identify provider verification as pending. Keep those factual limits rather than implying operational readiness through visual polish.

### Telegram homepage entry
A secondary Telegram bot button sits below the guest-access note in the existing teal cover. It uses the established pale control surface, dark green text and a message icon; a short adjacent note explains availability. The row wraps naturally on narrow phones. Its destination comes from `site-config.js` and accepts only HTTPS `t.me` bot paths, without query data, fragments or credentials. With no configured bot address, it opens Help → Telegram with a coming-soon explanation and a working web-intake link. With a configured address, it opens Telegram separately using `noopener noreferrer`; no browser care records are transferred.
