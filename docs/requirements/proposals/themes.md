# Proposal: museum themes (backlog CR-17)

Status: PROPOSED. Nothing in this file is approved, scheduled or part of `requirements.md` or `user-stories.md`. Version 0.2 | 30/11/2026 | Owner: product-manager | Planning ahead; written during iteration 5, phase 4 Verify. No iteration 5 document, requirement, story or backlog row is changed by this proposal. v0.2 records the user's first answers of 27/11/2026 (TQ-1, TQ-3, TQ-6, TQ-7, TQ-10, TQ-11) and adds what they bring in: changing the theme after publishing (FR-125, FR-127, FR-128) and theme music (FR-129 to FR-137, NFR-42). Six new questions, TQ-13 to TQ-18.

The draft requirements (section 4) are marked DRAFT. They move into `requirements.md` and `user-stories.md` at phase 1 of the iteration that takes this on (iteration 7), and only after the user approves the plan. Draft IDs may shift at that point if another iteration uses them first (iteration 6 is likely to add some).

## 0. Summary

| Item | Position |
|---|---|
| Model | One concept, a **theme**: a named look pack chosen by the Creator, one per museum. Named by mood, not by occasion. No separate "occasion" choice in the first release |
| Chosen by | The Creator, in the builder before publishing, and (user answer TQ-3) again on the edit page after publishing. Classic is preselected, so choosing is optional |
| What a theme changes | Wall, floor, runner, trim, ceiling treatment, frame colours, light and background colour, the finale's light and particle colours, a small set of accent colours on the Visitor's screens, and (user answer TQ-6) one ambient music track |
| What a theme never changes | The generated layout, walking and the Guide's behaviour, the photos (always unlit), the characters and their outfits, the builder and home screens |
| First release | 4 themes (user answer TQ-1): Classic (today's look, unchanged), Morning Light, Midnight, Festival. The 4th is the first to cut if time runs short (3 is the minimum for FR-41) |
| Change after publishing | User answer TQ-3: yes. Smallest change: a "Look" block on the edit page that changes only the theme through a new narrow action. It keeps the share link, the edit link, the photos, the words and the original 7-day end time. A recipient sees the new look the next time the link is opened; a visit already open does not change |
| Music | User answer TQ-6: each theme has one ambient track. Starts after the Visitor's tap on Start, fades in over 2 seconds, loops with no gap, has a visible mute control that is remembered, loads after the scene is ready. No track ships without a recorded licence (TQ-15, LEG-1) |
| Visitor | Cannot switch theme (user answer TQ-7). Can mute the music |
| Data | The museum document, the database column and the draft already carry a `theme` field that only accepts `default` today. The work is widening that list. Music adds no per-museum data (the track belongs to the theme) unless TQ-13 is accepted |
| Where assets live | Static files in the GitHub Pages build, music included. Nothing new on Supabase |
| Sequencing | User answer TQ-10: themes are iteration 7, after iteration 6 (plain three.js). Mood boards, palettes and contrast records (documents only) may be produced during iteration 6 |
| Size | Very large. Design and sound heavy. About 1.5 to 2.0 times CR-4 (estimate, low confidence; section 9.1), up from 1.0 to 1.5 before music and edit-after-publish |
| Still needs the user's answer before phase 1 | TQ-2, TQ-4, TQ-5, TQ-8, TQ-9, TQ-12 (from v0.1) and TQ-13 to TQ-18 (new), section 8. Defaults are given for each |

### 0.1 What the user has decided so far

| Question | Answer (user, 27/11/2026, passed on by the tech lead) | Matches my recommendation? |
|---|---|---|
| TQ-1 number of themes | 4 including Classic: Classic, Morning Light, Midnight, Festival | Yes |
| TQ-3 change after publishing | Yes | **No** (I recommended no for now) |
| TQ-6 sound | Add theme music: each theme has ambient music | **No** (I recommended none) |
| TQ-7 Visitor switching | The Visitor still cannot switch theme (the user chose music, not the switch) | Yes |
| TQ-10 sequencing | Iteration 7, after iteration 6, mood boards during iteration 6. No release date was given, so none is assumed | Yes |
| TQ-11 mood boards | Yes: the ux-ui-designer may produce mood boards, palettes and contrast records (documents only) during iteration 6 | Yes |

Where I recommended against, the answer stands and this file delivers it at the lowest cost I can see. The costs I raised in v0.1 (licensing, download weight, start-after-tap on iOS, a mute control) are now requirements below.

## 1. Problem and goal

### 1.1 Problem (read from the project documents, not from the user)

Every museum looks the same. The look is "A private view": a warm, candle-lit gallery with linen walls, oak floor, claret runner, brass and a claret finale room (`docs/design-spec.md` sections 1.1, 1.4 and 1.5). It suits a romantic gift. It does not suit every person or occasion the product is for (requirements section 3 names birthdays, anniversaries and family milestones). The Creator can change the photos, the words and the two characters, but not the room the Visitor walks through.

The requirements already point at the gap. FR-41 (Should) says the Creator can choose one of at least 3 museum themes, and US-18 is its story. FR-46 (Could) says wall and frame colours. Neither was built. CR-4 listed new themes as out of scope (FR-94) so that polish could finish first. ADR 0009 says themes "can vary materials, ceiling and lighting, and doorway offsets" without changing the layout contract.

### 1.2 What the user told me, and what I assumed

| Said by the user (27/11/2026) | Assumed by me (needs the user's answer or default) |
|---|---|
| "next major thing we're gonna build is now we have a static design of musum, we're gonna change that as multiple styles and theme: PO plan for it" | Everything else in this file. In particular: the Creator chooses, per museum, in the builder; the first release has 4 themes; a theme changes the look and not the layout; the names and looks in section 3. (v0.2: the user has since answered on 27/11/2026 that there are 4 themes, the Creator can change the theme after publishing, each theme has ambient music, and the Visitor cannot switch; see 0.1) |

The user's sentence says "multiple styles and theme". I read that as one feature that gives the museum more than one look. Whether "styles" and "theme" mean two things is TQ-5.

### 1.3 Goal

A Creator can make the museum look right for the person receiving it, by choosing one of a few finished looks in one step, with no design skill and no extra time (goal G-1 is 15 minutes or less for a 10-photo museum, and the choice must not push the median over it). The Visitor sees exactly what the Creator chose, on a phone, as quickly and smoothly as today.

### 1.4 Who chooses, when, and what the recipient sees

| Question | Recommendation | Why |
|---|---|---|
| Who chooses | The Creator, once per museum | The Creator knows the person. The Visitor opens a link and has no account, so a Visitor choice (TQ-7) adds a control and breaks the Creator's composed surprise |
| When | In the builder, before Review. A theme is saved with the draft and published with the museum | Same path as the other museum fields (FR-12, FR-47) |
| Where in the builder | A "look" block with 3 or 4 tiles on step 2 "Words", after the title, with Classic preselected. The designer makes the final call (TQ-2) | No new step, so the stepper and the "still to do" list (FR-85) stay as they are, and the step 2 live sample can show the theme's accent colours with no 3D. A new step would add time (G-1) |
| Required | No. Classic is preselected, so the list of things needed before publishing does not change | Keeps the quickest path as quick as today |
| Preview | The existing Preview (FR-11) shows the chosen theme. The tiles show still thumbnails, not a live 3D scene | One WebGL canvas at a time (ADR 0017, iOS context limits); a live 3D tile would mount a second canvas |
| What the Visitor sees | The Creator's theme from the welcome screen to the finale. There is no chooser on the Visitor side | Composed gift |
| What stays in the brand look | The loading screen before the museum data arrives (the theme is not known yet), error and not-found screens, the "WebGL unavailable" screen, the builder, the home page and dialogs | The theme is only known after the museum document loads, and the builder is the Creator's tool |
| After publishing | **Changeable (user answer TQ-3, 27/11/2026; not my recommendation).** Today the Edit screen offers view, copy and delete only (design spec 2.1) and the only way to change a published museum is to re-publish from the builder (FR-51, full edit, is Should and not built). Smallest change: a "Look" block on the edit page with the same tiles, a confirm button, and a new narrow action that changes only the theme (draft FR-125, FR-127, FR-128; section 4.5 sets out the edge cases) | Re-publishing needs the whole document and 1 to 20 ready photos, and the builder's draft may be gone. A theme-only action touches no photo, so it is also the cheapest to test |
| Music | One ambient track per theme (user answer TQ-6). Plays during the visit, with a visible mute control (section 2.2 and draft FR-129 to FR-137) | The track belongs to the theme, so the Creator makes no separate music choice (TQ-13 asks about an off switch) |

## 2. What a theme changes

### 2.1 The model: style, theme and occasion

| Option | What it is | For | Against |
|---|---|---|---|
| A. One concept: **theme** (recommended) | A named look pack, chosen once. Names describe a mood (for example "Morning Light"), not an event | One choice in the builder. Matches FR-41 and US-18 as written. Safe for sensitive uses: no theme says "birthday" or "memorial", so the Creator is never told what to feel | A Creator who thinks "birthday" must pick a mood. A short "good for" hint per theme (Could) can bridge that |
| B. Two choices: **style** (the room) and **occasion** (the mood and content) | Style sets materials and light. Occasion sets colours, finale flourishes, copy and sound | More expressive | Two choices on a 15-minute task. Occasion implies copy and sound, which multiplies design, QA and licensing. Combinations multiply the FR-89 character audit |
| C. Occasion only | Birthday, Anniversary, Memorial and so on | Easy to explain | Locks each look to one event. A memorial theme invites a wrong step (a celebratory finale on a sad occasion). The product is aimed at gifts, and the audience for the occasion list is open-ended |

Recommendation: **A**. If occasions matter later, add a "good for" line or a seasonal theme (see 3.3) rather than a second choice.

### 2.2 What a theme changes, element by element

"Procedural" means generated in code with no download, as the look is today (architecture 6.11: "nothing is downloaded for it").

| Element | Options | Recommendation |
|---|---|---|
| Room architecture and layout | (a) None, layout identical. (b) Cosmetic dressing only: ceiling treatment (solid, skylight, open sky), arch tops on doorways (the design spec already lists arch tops as optional and visual only, colliders stay boxes), trim and skirting profile, picture lights, small props. (c) Different layouts (round rooms, open plan, a garden) | **(b), cosmetic only, with a hard rule:** for the same photos the layout, slots, colliders, navigation graph, presentation zones and finale trigger are identical in every theme (draft FR-118). Reason: Guide navigation (NFR-26), presentation zones (FR-26), the camera partitions (ADR 0014) and every layout test would multiply by the number of layouts. (c) is a later, separate project (3.3) |
| Wall and floor materials | Colour only; colour and procedural pattern; colour plus image textures | **Colour and procedural pattern first.** Image textures only where a procedural result is not good enough, within the weight budget in 5.2. Applies to walls, skirting, floor, runner and its edge lines, ceiling, finale walls and floor |
| Lighting and time of day | (a) None. (b) A fixed time of day per theme: colour and strength of the hemisphere and key light, light temperature, background colour. (c) A moving day cycle | **(b).** Today's lights are one hemisphere light and one key light with no shadow maps. A theme changes their colour and strength only, so no new lights, no shadow maps and no draw-call cost. (c) is out: it needs motion, reduced-motion handling and constant re-measuring. Photos stay unlit (FR-40), so a darker theme never dims a photo |
| Frame styles | (a) None. (b) Colour and material of the 0.06 m border (outer frame and mount). (c) New frame shapes and thicknesses | **(b).** The photo display box, the 0.06 m total border and the 0.05 m depth do not change, so no photo shifts (FR-39). Shape variety is a later addition |
| Colour palette of the UI around the scene | (a) Nothing themed. (b) Only the Visitor's welcome screen, caption card, finale card, HUD tint and name label ring take 3 to 4 theme accent colours. (c) Everything, including the builder | **(b).** Builder, home, errors and dialogs stay in the brand "paper" look, so the Creator's tool is always the same and WCAG checks do not multiply. Every themed pair gets a recorded contrast ratio (5.5) |
| Finale | (a) Same as Classic. (b) The theme sets the light cone colour, the colour of the dust motes and the podium trim, with the podium, the trigger zone and the closing message unchanged. (c) A celebration effect (confetti, FR-43) | **(b).** FR-43 (confetti, Should) stays a separate, unbuilt item. A theme must never decide to celebrate: a quiet occasion needs a quiet finale |
| Ambient sound | (a) None. (b) One ambient loop per theme. (c) The Creator picks music separately (FR-42) | **(b), by the user's answer (TQ-6, 27/11/2026; I had recommended (a)).** Checked: no sound plays today. A search of `src/` for `AudioContext`, `new Audio` and `<audio` finds nothing; the settings store holds a `muted` flag (persisted in `localStorage`, architecture 8) and nothing reads it for playback, and section 4 step 1 of the requirements says "Tapping Start also enables sound" with nothing behind it. What already covers audio and is reused, not duplicated: NFR-24 (Must: audio never plays before a user gesture, the Visitor can mute at any time) stays as written and is the base for FR-129 to FR-131; FR-65 (Should) already puts a mute in the settings panel, and the HUD control in FR-130 must share the same `muted` state; A-11 (music licensed for commercial use, no user-uploaded audio) is the base for FR-136. FR-42 (the Creator chooses one of at least 3 tracks, or none) and US-19 conflict with the user's answer, because the track now belongs to the theme: at phase 1 FR-42 is reworded to "each theme has one ambient track" (FR-129), and a Creator-chosen track stays out of scope (FR-126). Costs, now requirements: licensing (FR-136, TQ-15), download weight (NFR-42), start-after-tap on iOS and in in-app browsers (FR-129, FR-132, NFR-9), pause in the background (FR-135), a visible mute control (FR-130), and decoded memory (section 5.2) |
| Character outfits | (a) Unchanged in every theme. (b) A themed outfit set | **(a), out of scope.** Characters have a triangle and draw-call budget (NFR-27) and an edge-contrast audit (FR-89) that cover every outfit. A themed outfit set changes the audit and the Creator's own choices (FR-97, FR-98) |

### 2.3 What is deliberately not in a theme

Layout, route length, number of rooms, photo placement (A-6), the Guide, joystick and camera, text size, fonts (extra fonts cost download; Fraunces and the system font stay), the closing message and every word the Creator wrote.

## 3. First release scope (MVP)

### 3.1 The themes

Names and looks are working proposals (TQ-8). The designer sets exact colours and records contrast ratios. The order below is also the build order: build the light themes before the dark one, because the character outline audit is the biggest unknown (5.6).

| # | Name (working) | Id | One-line look | Mood |
|---|---|---|---|---|
| 1 | Classic | `default` | Today's look, unchanged: linen walls, oak floor, claret runner, brass, claret finale room, light about 3000 K | Warm, romantic, general purpose |
| 2 | Morning Light | `morning-light` | Whitewashed plaster, pale ash floor, sage-green runner, pale-oak frames with white mounts, soft daylight about 5000 K, a pale sky-tone background, a soft sage finale room with a white podium | Bright, calm, family and quiet occasions |
| 3 | Midnight | `midnight` | Deep indigo walls, dark slate floor, a dusk-blue runner with silver edge lines, black frames with ivory mounts, dim cool ambient light with warm pools on the pictures, a finale room lit by a pale gold cone and a few warm points | Romantic evening, anniversaries |
| 4 | Festival | `festival` | Warm coral and butter-yellow walls, pale timber floor, a teal runner, white frames, bright sunlit light, a peach finale room with a gold cone and multicoloured motes | Lively, birthdays and celebrations |

The id `default` stays for Classic because every existing museum and draft already holds it (5 and 6).

Why 4: they cover warm, bright, dark and colourful, which is the widest spread the character audit and the budget can afford. FR-41 asks for at least 3. Classic counts as one. If time or the audit runs short, ship Classic, Morning Light and Midnight, and defer Festival (draft FR-123 is Should for this reason).

### 3.2 Out of scope for the first release

- A Creator-chosen music track separate from the theme, Creator-uploaded audio (A-11), a volume slider, sound effects (footsteps, clicks), voice or speech of any kind, a music sample button on the theme tiles (the Creator hears the track in Preview, FR-137)
- Confetti or any celebration effect (FR-43)
- Different layouts, extra rooms, an outdoor scene, changes to doorways or colliders
- The Visitor switching theme
- Per-picture or per-room themes
- Custom colours or user-uploaded textures (FR-46 stays Could)
- Themed character outfits or accessories
- A themed builder or home page
- A moving day cycle, weather, or any new animation
- Telling a recipient who already has the link open that the look changed, polling for changes, or any live update of an open visit (FR-128)
- Seasonal themes and an "occasion" choice

### 3.3 Candidate later additions

| Candidate | Note |
|---|---|
| Seasonal themes (Valentine's Day, Christmas, Autumn) | A-13 says demand spikes around Valentine's Day, birthdays and Christmas. A seasonal theme is a normal theme once the pipeline exists (draft NFR-41). Christmas 2026 is not reachable (4 weeks away); Valentine's Day is 14/02/2027 |
| Seaside, Garden, Winter, Retro | More moods |
| A "good for" hint on each tile | Could. Bridges the mood and occasion gap |
| Full edit after publishing (photos, words, characters) | FR-51 (Should). The theme-only change in FR-125 does not build it |
| Creator picks a track, or a second track per theme, or a volume slider | After the first tracks ship and licensing (A-11, LEG-1) are settled |
| A themed frame shape set, themed props | After the budgets are measured |
| Different layouts (circular room, open plan, garden) | A separate project: it changes ADR 0009, navigation, the Guide and every layout test |
| Custom colours inside a theme (FR-46) | Only after the first themes ship |
| Themed outfits | Only with a new character audit |

## 4. DRAFT requirements and user stories

**DRAFT. Not added to `requirements.md` or `user-stories.md`.** Format follows the project's documents. Source: the user's answers of 27/11/2026 (0.1) are the source for: 4 themes, change after publishing (FR-125, FR-127, FR-128), one ambient track per theme (FR-129) and no Visitor switch (FR-126). Everything else below, including every figure, is the product-manager's assumption (1.2), not the user's words, except where it quotes an existing requirement.

IDs continue from the current highest: FR-111, NFR-35, US-81, Q-48, A-44 (requirements and stories v0.8.2). New epic: **E12 Museum themes**. In this proposal the new questions are numbered TQ-1 to TQ-18 so they do not collide with existing Q-numbers; they get Q-49 onward at phase 1 (listed in section 8).

### 4.1 Draft functional requirements (Epic E12)

Priority key: M Must, S Should, C Could, W Won't (this release).

| ID | Pri | Requirement (DRAFT) | How it is checked |
|---|---|---|---|
| FR-112 | M | The Creator can choose one theme for the museum, from a list of at least 3 themes, in the builder before publishing. Classic is selected for every new draft. Choosing is optional: the list of things required before publishing (FR-85) does not change | e2e test (US-82); manual check of the Review step |
| FR-113 | M | The chosen theme is saved with the draft on the device (FR-12) and in the published museum, as exactly one theme per museum | Unit test of the draft and the document; e2e reload test |
| FR-114 | M | The welcome screen, the entrance hall, every gallery room and the finale room render the chosen theme, in the Visitor's visit, in the builder's Preview and in the Visitor preview. No room renders another theme | e2e visual test per theme (US-83, US-84) |
| FR-115 | M | The chooser shows, for each theme, its name, a description of at most 60 characters and a still thumbnail of at most 30 kB. It does not start a 3D canvas | e2e test; file size check; test hook shows 0 extra canvases |
| FR-116 | M | A museum published before themes, and a draft saved before themes, has no theme or the value `default`. It loads without error, renders as Classic and needs no migration or action from the Creator | e2e and Deno tests with old documents (US-85) |
| FR-117 | M | A publish request with a theme id that is not in the list is refused with a validation error and nothing is stored. A Visitor whose build does not know a stored theme id sees Classic and no error | Deno test; unit test of the Visitor fallback (US-84) |
| FR-118 | M | For the same photos, the generated layout (rooms, picture slots and normals, colliders, partitions, navigation graph, presentation zones, finale centre and radius) is identical in every theme | Unit test comparing layouts across themes: slot positions within 0.001 m, all other values equal |
| FR-119 | M | In every theme the photos stay unlit and evenly lit (extends FR-40): no light, wash or decal overlaps a photo's area, and the picture's rendered mean colour stays within 5% of the photo's own mean colour (tolerance to be confirmed from the first measurement) | Scene-graph unit test; QA pixel test per theme (US-86) |
| FR-120 | M | Characters stay clear in every theme (extends FR-89): every cell (option, body zone and backdrop, at least 25 samples) on every backdrop of every new theme has a median edge contrast of at least 3:1 at pixel ratio 1.5, with no accepted exceptions. X-1 to X-5 stay accepted for Classic's linen wall only. FR-90 and the per-character budgets in NFR-27 are unchanged | QA's edge-contrast audit under the FR-89 test conditions, per theme (US-87) |
| FR-121 | S | The Visitor's welcome screen, caption card, finale card, HUD tint and name label ring take a small set of theme colours (at most 4). The builder, home page, error screens and dialogs are never themed | Computed-style test on each surface per theme (US-88) |
| FR-122 | S | The theme sets the finale's light cone colour, dust mote colour and podium trim colour. The podium, trigger zone and closing message are unchanged and no confetti plays (FR-43 stays separate) | e2e visual test per theme (US-91) |
| FR-123 | S | A fourth theme, Festival, is available in the chooser, and every criterion for FR-112 to FR-122 holds for it | All US-82 to US-91 criteria on Festival (US-92) |
| FR-124 | S | On the Low graphics tier (ADR 0016) every theme drops the same extras Classic drops today (environment map, light cone, dust motes, full-size textures) and keeps its own palette | Test hook snapshot per theme on Low (US-89 AC-6) |
| FR-125 | M | **(Reworked in v0.2; was Could; user answer TQ-3.)** The Creator can change the theme of a published museum on the edit page (`#/edit/:editToken`), by choosing a tile and pressing a confirm button. The change is sent as a theme-only action that writes the `theme` value and nothing else. The confirm button is disabled while the chosen tile is the current theme | API (Deno and mock) tests and e2e (US-93) |
| FR-126 | W | Not in this release: the Visitor choosing or switching a theme; a Creator-chosen music track separate from the theme (FR-42 as written); Creator-uploaded audio; a volume slider; sound effects or speech; layouts that differ between themes; themed outfits; custom colour pickers (FR-46); per-picture or per-room themes; a day cycle or weather; a themed builder; user-uploaded textures; notifying or live-updating a recipient whose visit is open | None |
| FR-127 | M | A theme change after publishing leaves unchanged: the share link, the edit link, every photo and caption, the names, the characters, the messages, `published_at` and `expires_at` (so the 7 days are neither extended nor shortened, NFR-16 (b)), and the end date shown on the edit page. It needs no photo upload and no space check, so it is accepted when space is full (FR-107). It writes at most 40 bytes (NFR-39) | API tests comparing the stored row before and after; e2e: end date text identical before and after; test with space-full on |
| FR-128 | M | The new theme reaches a recipient on the next load of the share link: a link opened or reloaded 5 seconds or more after the Creator sees the success message shows the new theme. A visit that is already open does not change: it keeps its theme, track and state until it is closed or reloaded. Nothing polls for the change and no notice is shown to the recipient | e2e: two pages, one open before the change, one opened after (US-94) |
| FR-129 | M | **(Extends NFR-24; reworks FR-42; user answer TQ-6.)** Each theme has exactly one ambient music track, defined with the theme. No track contains speech or lyrics. The track starts only after the Visitor's first tap on Start on the welcome screen (the same gesture NFR-24 requires), and never before it | Unit test of the theme list (one track id each); e2e with an audio spy: no play before Start, play after (US-95) |
| FR-130 | M | During the visit a music control is always visible on the Visitor's screen, in the HUD (placement is the designer's call). It is at least 44 by 44 CSS px, reachable and operable by keyboard (Tab, then Space or Enter), has a visible focus indicator, and exposes its state to a screen reader as a pressed button named "Music" (`aria-pressed`) with a description that names the track mood and says it has no words. It toggles the same `muted` setting as the settings panel (FR-65). The state is saved on the device and applies to the next visit on that device | e2e (keyboard, aria snapshot, 44 px box); unit test of the shared store (US-96) |
| FR-131 | M | Level and transitions: the track plays at the file's own level (no gain above 1.0), fades in from silence over 2 seconds (tolerance 0.3 seconds) on the first start, fades in over 0.5 seconds on unmute, and goes silent within 500 ms of Mute. It loops with no silent gap longer than 20 ms and no audible click at the loop point | Audio spy for timings; waveform analysis of two consecutive passes (the loop point) plus a listening check by a named person (US-95, US-96) |
| FR-132 | M | Music never delays the scene: the track's download starts only after the scene is ready (the `ready` state in the test hook), and the scene-ready time (NFR-3) is the same with and without music, within the run-to-run variation of 3 runs. If the track fails to download or decode, or the browser refuses to play, the visit continues in silence, no error message appears, and the control shows its muted state with a description of "Music is not available" | Network capture order; e2e with the track request blocked (US-97) |
| FR-133 | S | When the device requests reduced motion (FR-62) and the Visitor has never used the music control, the music starts muted and the control shows the muted state. One activation of the control starts it, with the 0.5 second fade. The Visitor's own choice, once made, wins over this rule. **Depends on TQ-14** (reduced motion is not by itself a request for silence) | e2e with the media feature emulated (US-100) |
| FR-134 | S | **Depends on TQ-13.** The Creator can turn the museum's music off with one switch next to the theme tiles, on in every new draft. When off, no track downloads and the Visitor sees no music control. Costs one boolean in the document | e2e, validator test (US-99) |
| FR-135 | M | The music pauses within 1 second when the page becomes hidden (tab switch, screen lock, app switch) and resumes with a 0.5 second fade-in when it is shown again, unless muted. It stops, with a 1 second fade-out, when the Visitor leaves the visit (Exit preview, navigating away) and starts again from the beginning on the next start. It never plays on the home page, the builder or any error screen | e2e with the visibility API; manual check on a phone (V-1) (US-96) |
| FR-136 | M | **(Extends A-11; legal item LEG-1.)** Every track in the build has a licence record in the repository's `docs/` folder (not in `public/`): the source, the licence text or a copy of the receipt, the date, and that it allows commercial use in a public website for at least 5 years, with no requirement to show attribution in the app (or, if attribution is required, a credits line is itself a requirement, TQ-15). No track is in a deployed build without its record. A placeholder tone may be used only for tests and never in a deployed build | Documents check by the product-manager at phase 4; build-time check that each track id has a licence file (US-98) |
| FR-137 | S | In the builder's Preview (FR-11) the theme's track plays under the same rules as FR-129 to FR-135, started by the Creator's press of the Preview button, with the same control | e2e (US-95 AC-6) |

### 4.2 Draft non-functional requirements

| ID | Pri | Area | Requirement (DRAFT) | Verification |
|---|---|---|---|---|
| NFR-36 | M | Bundle and asset weight | (a) NFR-27 is unchanged: the combined 3D code (`three-*` plus `scene-shared-*`, or whatever iteration 6 names its chunks) stays at 1,000 kB minified or less. The theme engine code counts in it. (b) The themes feature adds at most 40 kB minified to the combined figure measured at the end of iteration 6 (my estimate of the need is 10 to 20 kB, doubled for margin; not verified). (c) A Visitor downloads only the chosen theme's own assets (textures, data, not the music track, which NFR-42 budgets separately), at most 250 kB compressed, and requests no other theme's assets, including no other theme's track. (d) A theme thumbnail is at most 30 kB. All theme files in the build total at most 1 MB. (e) The first view stays within 1.5 MB (architecture) and NFR-4 (10 MB). (f) The builder's JS before the preview canvas stays within 120 kB gzipped | `check-bundle-size.mjs`; performance-optimiser audit; network capture of one visit per theme |
| NFR-37 | M | Frame rate, load and memory per theme | For every theme: NFR-1 holds (60 FPS on the reference laptop, 30 FPS on the reference phone, including the Low tier, over 60 seconds in a 20-picture museum with at least 5 Guide presentations); the scene is ready within 8 seconds on 4G (NFR-3) and no more than 500 ms later than Classic (median of 3 runs, the method in `docs/performance.md`); draw calls are at most 120 and triangles at most 150,000 (existing budgets) and at most 20 draw calls and 20,000 triangles above Classic at 20 pictures; textures that are not photos total at most 15 MB on High and 6 MB on Low, so the total stays within 100 MB (GPU texture budget); after a 15-minute session texture and geometry counts are flat (NFR-6, PERF-1) | performance-optimiser measurement on the reference profile and `renderer.info`; real phones are V-1 |
| NFR-38 | M | Accessibility per theme | For every theme, every text and component pair on the Visitor's surfaces is recorded with its measured contrast ratio (design spec 4.2 per theme): text at least 4.5:1, component boundary and focus ring at least 3:1 (WCAG 2.2 AA, NFR-12, NFR-30). Name labels and captions stay at least 4.5:1 against their backing over every wall and floor of the theme. The standing pools and the podium ring contrast with the floor around them by at least 1.5:1 (my figure; the designer confirms). A theme adds no motion beyond what Classic does under reduced motion (FR-62). No theme uses colour alone to show a state | Designer's contrast record; automated contrast test of computed styles; manual check |
| NFR-39 | M | Free-tier cost | Themes are static files in the GitHub Pages build. No new Supabase table, bucket, function, secret or per-museum file. The theme costs at most 40 bytes per museum document. No request to another domain (NFR-13, CSP). The 7-day life, the capacity arithmetic in NFR-32 (e) and the 80% space-full lines (FR-104) are unchanged | Diff review; document size test; CSP check |
| NFR-40 | M | Classic unchanged and old data safe | Classic renders as it does at the end of iteration 6, within the tolerance of the existing visual spec; share and edit links, the four builder steps and their order, and US-1 to US-81 criteria still pass with Classic selected. The document and draft change only by accepting more values for the existing `theme` field (extends NFR-29's rule) | Visual spec; full e2e suite; Deno and unit tests with old documents |
| NFR-42 | M | Audio budget and hosting | **(Extends NFR-24; assumptions mine, to be confirmed by the architect, technical-artist and performance-optimiser.)** (a) One file per theme, 4 files, in one format that plays in the latest two versions of Chrome, Edge, Safari (including iOS Safari) and Firefox: recommended AAC-LC in an M4A container, because I could not confirm Opus support on iOS Safari from memory (Not verified). (b) Each track is 60 seconds long (tolerance 5 seconds) and at most 400 kB; at 48 kbps stereo, 60 seconds is 360 kB (48,000 bits a second divided by 8, times 60). (c) Each track is mastered to an integrated loudness of -20 LUFS (tolerance 1 LU), with a true peak of -1 dBTP or lower, and the four tracks are within 1 LU of each other. (d) A Visitor downloads one track, at most 400 kB, after scene-ready (FR-132); the first-view budgets (1.5 MB, NFR-4) do not include it. (e) The audio player code is at most 6 kB minified, is loaded with the Visitor route and not in the 3D chunks, or, if it must sit in them, it counts inside NFR-36 (b). (f) Decoded audio held in memory is at most 12 MB (a 60 second, 44.1 kHz, stereo, 32-bit decoded buffer is about 21.2 MB by my arithmetic, so a stereo track needs streaming playback or a mono or lower-rate decode; mono is about 10.6 MB; the architect chooses, section 8, architect question AQ-1). (g) All four files total at most 1.6 MB in the Pages build, served from the same origin: no third-party host, no new Supabase object, and if the site sets a content security policy, media from the same origin is allowed and nothing else (NFR-13). (h) During the 5 seconds after the music starts, NFR-1 still holds | File size and `ffprobe` or equivalent for format and length; loudness with an EBU R128 meter (for example `ffmpeg` `ebur128`); network capture; performance-optimiser heap measurement on the reference profile; real iPhone and Android phone check is V-1 |
| NFR-41 | S | Cost of the next theme | A new theme is added by a theme definition, its assets, its thumbnail, the id list and tests, with no change to scene controllers, navigation, the Guide or the layout code. The list of theme ids is single-sourced: a test fails if the frontend, the scene and the validator disagree | Diff review when the 4th theme is added; unit test |

Must count (v0.2, counted from the tables above): 9 functional from v0.1 (FR-112 to FR-120), 9 functional added or raised in v0.2 (FR-125, FR-127, FR-128, FR-129, FR-130, FR-131, FR-132, FR-135, FR-136), 5 non-functional from v0.1 (NFR-36 to NFR-40) and 1 added (NFR-42): **24 new Musts** (the project total would go from 90 to 114; v0.1 said 14 and 104). That is far above the usual limit of about 10. Each was challenged: FR-112 to FR-114 are the feature itself; FR-116, FR-117 and NFR-40 protect existing museums and the Visitor from errors; FR-118 protects the layout and the Guide; FR-119, FR-120 and NFR-36 to NFR-39 are existing guard rails (FR-40, FR-89, NFR-27, NFR-1 to NFR-8, NFR-12, NFR-32) extended to each theme; FR-125, FR-127 and FR-128 are the user's "yes" to change after publishing, and FR-127 is what stops it breaking the 7-day promise; FR-129 to FR-132, FR-135, FR-136 and NFR-42 are the user's "add theme music" plus the rules that stop it breaking NFR-24, NFR-3, A-11 and the free-tier budgets. FR-133, FR-134, FR-137, FR-123, FR-124 and the rest are Should.

Trimming order if the iteration must shrink: (1) FR-115 thumbnails to Should (names and descriptions stay); (2) NFR-38's pool and ring figure to Should; (3) the whole music group (FR-129 to FR-132, FR-135, FR-136, NFR-42) can move to a following iteration without touching the look, because a theme's track is only an extra field in the theme definition. Option (3) is the natural split if licensing is not settled (TQ-17). Nothing else can come out without breaking an existing Must.

Changes needed to existing text at phase 1 (not made now): FR-41 and US-18 rewritten in place (the new IDs refine them, no renumbering); FR-40 reworded from "the default theme" to "every theme"; the section 5 table row "One default museum theme ... Multiple themes (Release 2)"; **FR-42 and US-19 reworded** from "the Creator chooses one of at least 3 tracks, or none" to "each theme has one ambient track" (FR-129), with a Creator-chosen track kept out of scope (FR-126); Q-8 (music is Release 2) closed by the user's answer; NFR-24 kept as written (FR-129, FR-130 and FR-135 extend it); FR-65 gets a note that the HUD music control and the settings mute are one setting (FR-130); FR-51 gets a note that a theme-only change is built by FR-125 and the rest of edit-after-publish stays Should; NFR-16 (b) and the architecture 7.4 "Re-publishing ... does not extend it" line get a sentence that a theme change does not extend it (FR-127); design spec 2.1 (edit screen: view, copy, delete) gets a Look block; FR-94 and the out-of-scope CR-4 line are CR-4 only and need no change.

### 4.3 Draft user stories

#### Epic E12: Museum themes

##### US-82: Choose the look for my museum (FR-112, FR-113, FR-115, Must)
As a Creator, I want to pick a look for the museum, so that it suits the person who will walk through it.

**Acceptance criteria**
- AC-1 Given I am on the builder step that holds the look chooser, when I view it, then I see one tile for each theme in the list (at least 3), each with a name, a description of 60 characters or fewer and a thumbnail, and the Classic tile is selected
- AC-2 Given the chooser is open, when I select a tile by tap, click, or by Tab to the tile and Space or Enter, then that tile shows a selected state that does not rely on colour alone and every other tile shows none
- AC-3 Given I did not touch the chooser and everything else needed is done, when I reach Review, then Publish is available
- AC-4 Given I chose a theme and then reload the builder, when the draft is restored, then the same theme is selected
- AC-5 Given a 360 px wide phone, when I view the chooser, then each tile is at least 44 by 44 CSS px with at least 8 px between tiles, and at 200% text size the page does not scroll sideways
- AC-6 Given a thumbnail fails to load, when the chooser draws, then the tile still shows its name and description and can still be selected

##### US-83: See the look in the preview (FR-114, FR-115, Must)
As a Creator, I want the Preview to show the theme I chose, so that I know what the recipient will see.

**Acceptance criteria**
- AC-1 Given I chose theme X, have at least 1 photo and both names, when I press Preview, then the entrance hall, the first gallery room and the finale room use X's walls, floor and light
- AC-2 Given I changed the theme after an earlier preview, when I press Preview again, then the new theme is shown
- AC-3 Given the preview is loading, when the theme or photos are still arriving, then a loading screen with progress shows and no blank screen appears (FR-57)
- AC-4 Given one of the theme's texture files fails to load, when the preview starts, then within 3 seconds the scene shows that theme's flat-colour materials and the preview continues with no error dialog
- AC-5 Given I press Exit preview, when I return to the builder, then the same theme is still selected
- AC-6 Given the chooser is on screen, when I count the 3D canvases on the page, then there are none from the chooser (0 added)

##### US-84: The Visitor sees the Creator's look (FR-114, FR-117, FR-118, Must)
As a Visitor, I want the museum to look the way the Creator chose, so that it feels made for me.

**Acceptance criteria**
- AC-1 Given a museum published with theme X, when I open the share link and tap Start, then the entrance hall, every gallery room and the finale room use X
- AC-2 Given the same museum content published once with each theme, when the layouts are generated, then every picture slot position is identical across themes within 0.001 m, and rooms, colliders, navigation graph and finale are equal
- AC-3 Given a stored museum holds a theme id this build does not know, when I open the link, then the Classic look shows and no error message appears
- AC-4 Given a publish request names a theme id not in the list, when the server validates it, then it refuses with a validation error that names the theme field and stores nothing
- AC-5 Given the museum data has not arrived yet, when the loading screen shows, then it uses the brand look and never a theme's look
- AC-6 Given the Guide walks and presents in any theme, when a 30-minute simulated roaming run completes, then the Guide is stuck for no more than 10 seconds (NFR-26 holds in every theme)

##### US-85: Older museums look as before (FR-116, NFR-40, Must)
As a Creator who published earlier, I want my museum and links to keep working and looking the same, so that nothing I already sent breaks.

**Acceptance criteria**
- AC-1 Given a published museum whose document has theme `default` or no theme, when I open it, then it renders as Classic and differs from the end-of-iteration-6 baseline by no more than the tolerance in `visual.spec.ts`
- AC-2 Given a draft saved on a device before themes existed, when the builder restores it, then Classic is selected and nothing asks me to choose
- AC-3 Given a museum published before themes, when its share link and edit link are opened after the release, then both work as before
- AC-4 Given the themed build with Classic selected, when the existing acceptance tests for US-1 to US-81 run, then they pass

##### US-86: Pictures stay easy to see in every theme (FR-119, NFR-38, Must)
As a Visitor, I want every photo to be clear whatever the room looks like, so that the pictures are the point.

**Acceptance criteria**
- AC-1 Given any theme, when I stand in a picture's standing pool, then the photo uses the unlit material and no wash, decal or light overlaps the photo's area
- AC-2 Given any theme at pixel ratio 1.5, when the photo's area is sampled, then its mean colour is within 5% of the photo's own mean colour
- AC-3 Given any theme, when a name label or caption card shows over any wall or floor of that theme, then its text is at least 4.5:1 against its backing
- AC-4 Given any theme on a 360 by 640 phone at the default camera distance, when I look at a picture, then the outer edge of the frame contrasts with the wall behind it by at least 1.5:1 (my figure; the designer confirms)

##### US-87: Characters stay clear in every theme (FR-120, Must)
As a Visitor, I want the two characters to stand out from the walls and floor in every theme, so that I can always see where I and the Guide are.

**Acceptance criteria**
- AC-1 Given any new theme, when QA's audit runs under the FR-89 test conditions (screen scale 3, canvas pinned at pixel ratio 1.5, first case discarded), then every cell on every backdrop of that theme has a median edge contrast of at least 3:1 and none is listed as an exception
- AC-2 Given Classic, when the same audit runs, then the only cells under 3:1 are X-1 to X-5 on the linen wall
- AC-3 Given any theme, when a character is rendered, then its triangle and draw-call counts equal its counts in Classic

##### US-88: The Visitor's screens stay readable in every theme (FR-121, NFR-38, Must)
As a Visitor, I want text and buttons to be readable in every theme, so that the look never gets in the way.

**Acceptance criteria**
- AC-1 Given any theme, when the welcome screen shows, then body text is at least 4.5:1 against its background and the Start button's boundary is at least 3:1
- AC-2 Given any theme, when the HUD shows over any wall, floor or finale backdrop of that theme, then HUD icons and text are at least 4.5:1 against the HUD backing and the keyboard focus ring is at least 3:1
- AC-3 Given I choose any theme, when I use the builder, the home page, an error screen or a dialog, then their colours are the same as with Classic
- AC-4 Given the device asks for reduced motion, when any theme is shown, then the theme adds no motion beyond what Classic does under reduced motion
- AC-5 Given the design spec, when I read the contrast record, then every Visitor-surface pair for every theme is listed with its ratio

##### US-89: Every theme is fast on a phone (NFR-36, NFR-37, FR-124, Must)
As a Visitor on a phone, I want every theme to open and run as well as Classic does, so that the look costs me nothing.

**Acceptance criteria**
- AC-1 Given the production build, when the bundle check runs, then the combined 3D code is at most 1,000 kB minified and the themes feature has added at most 40 kB to the figure measured at the end of iteration 6
- AC-2 Given I open a link for theme X, when the network is captured, then X's own assets total at most 250 kB compressed and no other theme's assets are requested
- AC-3 Given the reference phone profile (4G, 4x CPU slowdown) and a 20-photo museum, when the scene is ready, then it is ready within 8 seconds and within 500 ms of Classic, median of 3 runs
- AC-4 Given the Low tier and a 20-photo museum with at least 5 presentations over 60 seconds, when the frame rate is measured on the reference profile, then it is at least 30 FPS in every theme
- AC-5 Given a 15-minute session in any theme, when texture and geometry counts are read at the start and the end, then they have not grown
- AC-6 Given the Low tier, when the scene snapshot is read for any theme, then it reports no environment map, no light cone and no dust motes

##### US-90: Hosting stays free (NFR-39, Must)
As the owner, I want themes to add no hosting cost and no Supabase usage, so that the free plan still holds.

**Acceptance criteria**
- AC-1 Given the themes change, when the diff is reviewed, then it adds no Supabase table, bucket, function or secret, and the theme is stored in the existing `theme` text column
- AC-2 Given a museum published with any theme, when its document is stored, then it is at most 40 bytes larger than the same museum on Classic
- AC-3 Given the deployed site, when the build's file list and the network requests are read, then every theme file is in the Pages build and no request goes to Supabase Storage or another domain for a theme file

##### US-91: The finale takes on the theme's light (FR-122, Should)
As a Creator, I want the finale room to fit my theme, so that the last moment matches the rest.

**Acceptance criteria**
- AC-1 Given any theme on the High tier, when the Visitor enters the finale, then the light cone, motes and podium trim use that theme's colours
- AC-2 Given reduced motion is requested, when the Visitor enters the finale, then the motes do not drift, as in Classic
- AC-3 Given any theme, when the closing message shows, then no confetti or other celebration effect plays

##### US-92: A fourth theme, and a cheap next one (FR-123, NFR-41, Should)
As the team, we want the fourth theme and the pipeline to be ready, so that later themes are cheap.

**Acceptance criteria**
- AC-1 Given Festival is built, when the chooser shows, then it lists 4 themes and the criteria of US-82 to US-91 pass for Festival
- AC-2 Given a theme is added, when the diff is reviewed, then it changes only the theme definition, its assets, its thumbnail, the id list and tests, and no file in scene controllers, navigation, the Guide or the layout code
- AC-3 Given the list of theme ids is held in the frontend, the scene and the validator, when a unit test compares them, then they are equal

##### US-93: Change the look after publishing (FR-125, FR-127, Must; reworked in v0.2, was Could)
As a Creator, I want to change the look of a museum I have already published, so that I can fix a wrong choice without rebuilding or re-uploading anything.

**Acceptance criteria**
- AC-1 Given I open my edit link for a published museum, when the page loads, then I see a Look block with one tile for each theme, the current theme's tile is selected (not by colour alone), and the confirm button is disabled
- AC-2 Given I select a different tile and press confirm, when the request succeeds, then I see a success message within 3 seconds on a 4G profile, the new tile shows as current, and the confirm button is disabled again
- AC-3 Given I changed the theme, when I compare the share link, the edit link, the photo count, the names and the end date and time before and after, then all are identical (to the minute for the end time) (FR-127, NFR-16 (b))
- AC-4 Given a wrong, missing or malformed edit token, when a theme change is sent, then it is refused with the same not-found answer as every other bad token and the stored theme is unchanged
- AC-5 Given the change request fails (network error, server error or rate limit), when I see the result, then the old theme is still shown as current, I see a message with a Try again control, and the stored theme is unchanged
- AC-6 Given the request names a theme id that is not in the list, when the server validates it, then it refuses with a validation error naming the theme field and stores nothing
- AC-7 Given storage is at or above the space-full line (FR-104), when I change the theme, then it succeeds, and the delete and view controls still work (FR-107)

##### US-94: The recipient sees the new look on the next open (FR-128, Must)
As a Visitor, I want a museum I am already walking through not to change under me, and a museum I open later to show the Creator's current look, so that the visit is never disrupted.

**Acceptance criteria**
- AC-1 Given I opened the share link before the Creator changed the theme, when the change succeeds while I am walking, then my visit keeps its old look, its old music track and my position until I reload, with no notice and no pause, over a 60-second observation
- AC-2 Given the Creator's success message appeared 5 seconds ago or more, when I open or reload the share link, then the new theme shows from the welcome screen to the finale
- AC-3 Given the museum has expired or has been deleted, when the Creator opens the edit link and tries to change the theme, or I open the share link, then both show the same uniform not-found answer as today and nothing is changed or stored
- AC-4 Given the Creator changes the theme twice within 10 seconds from two browser tabs, when I open the link afterwards, then I see the theme of the later request that the server accepted (last write wins) and no error shows
- AC-5 Given I am mid-visit and the museum's 7 days then end, when I keep walking, then the visit continues as it does today (existing behaviour, NFR-16); a theme change adds no new behaviour to it
- AC-6 Given the Creator re-publishes from a builder draft that still holds an older theme, when the publish succeeds, then the theme sent by the builder is stored (the publish wins, as it sends the whole document), and the end time is unchanged

##### US-95: The theme's music starts after I tap Start (FR-129, FR-131, FR-137, Must)
As a Visitor, I want soft music that fits the room, starting only when I choose to begin, so that it adds to the surprise without startling me.

**Acceptance criteria**
- AC-1 Given a museum with any theme, when the welcome screen is showing and I have not tapped Start, then no audio is playing and none has been started (the audio spy reports 0 play calls)
- AC-2 Given the scene is ready and I tap Start, when the track is loaded, then it begins within 500 ms of the later of the tap and the end of loading, rising from silence to full level over 2 seconds (tolerance 0.3 seconds)
- AC-3 Given the track has played to its end, when it repeats, then the silent gap at the loop point is 20 ms or shorter and there is no click, and the 2-second fade-in does not repeat
- AC-4 Given I tap Start before the track has finished loading, when it finishes, then it starts with the same fade-in and I do not need to tap again
- AC-5 Given each of the 4 themes, when I start a visit, then the track that plays is that theme's own, and no other theme's track was requested
- AC-6 Given I am the Creator and press Preview, when the preview opens, then the same rules apply with the Preview press as the gesture, and the track stops with a 1-second fade-out when I press Exit preview

##### US-96: Mute, unmute and leave the music behind (FR-130, FR-135, FR-131, Must)
As a Visitor, I want to silence the music at any time with one control and have it remembered, so that I can listen in my own surroundings.

**Acceptance criteria**
- AC-1 Given a visit is running, when I look at the screen, then a music control is visible, at least 44 by 44 CSS px, with at least 8 px to its neighbours, at 320 px width and at 200% text size
- AC-2 Given I press the control by tap, click, or by Tab then Space or Enter, when the music is playing, then the control shows its muted state within 100 ms and the sound is silent within 500 ms
- AC-3 Given I use a screen reader, when the control receives focus, then it is announced as a button named "Music" with its pressed state and a description that says the track is instrumental with no words
- AC-4 Given I muted the music, when I reload the page or open another museum on the same device, then it starts muted and the control shows the muted state, and I can unmute it with one activation (0.5 second fade-in)
- AC-5 Given the settings panel (FR-65) has a mute option, when I change either control, then the other shows the same state at once
- AC-6 Given the music is playing, when the page becomes hidden for 5 seconds and then shown, then the music paused within 1 second of hiding and resumes within 1 second of showing, unless I had muted it
- AC-7 Given I am on the home page, the builder (outside Preview) or an error screen, when I look and listen, then there is no music control and no sound

##### US-97: Music never slows or breaks the museum (FR-132, NFR-42, NFR-37, Must)
As a Visitor on a phone, I want the music to arrive after everything else and to cost me little, so that the museum opens as fast as before.

**Acceptance criteria**
- AC-1 Given a visit on the reference phone profile (4G, 4x CPU slowdown), when the network is captured, then the track request starts after the scene-ready event and no earlier
- AC-2 Given the same museum with and without music, when the scene-ready time is measured, median of 3 runs, then the two medians differ by no more than the largest spread between the 3 runs of Classic
- AC-3 Given any theme, when the track file is checked, then its format is the agreed one, its length is 60 seconds plus or minus 5, its size is 400 kB or less, its loudness is -20 LUFS plus or minus 1 LU and its true peak is -1 dBTP or lower
- AC-4 Given the track request is blocked or returns an error, when I tap Start, then the visit runs in silence, no error message or dialog appears, and the control shows its muted state with the description "Music is not available"
- AC-5 Given the browser refuses to play (for example an in-app browser), when I tap Start, then the same silent behaviour applies and one activation of the control tries once more
- AC-6 Given a 15-minute visit with the music playing, when the decoded audio memory and the frame rate are measured on the reference profile, then memory for audio is 12 MB or less, memory does not grow between minute 1 and minute 15, and the frame rate holds NFR-1 over the first 5 seconds of playback
- AC-7 Given the production build, when its files are listed, then the four tracks total 1.6 MB or less and are served from the same origin, with no request to another domain

##### US-98: Music is properly licensed (FR-136, Must)
As the owner, I want every track to be original or properly licensed for a public commercial website, so that the product carries no legal risk from its sound.

**Acceptance criteria**
- AC-1 Given each track in the build, when `docs/` is checked, then a licence record exists with the source, the licence text or receipt, the date and the licensed uses (commercial, public web, at least 5 years)
- AC-2 Given a track whose record is missing, when the build check runs, then it fails and names the track
- AC-3 Given the licence requires attribution, when the plan is reviewed, then a credits requirement exists (otherwise this track is not allowed)
- AC-4 Given the deployed build, when its audio files are listed, then none is a placeholder tone used for testing
- AC-5 Given the legal review (LEG-1) has not covered the music licences, when the release readiness report is written, then it lists that as an open risk and the user decides before release

##### US-99: Switch the music off for a museum (FR-134, Should; depends on TQ-13)
As a Creator, I want to turn the music off for a museum, so that a quiet occasion stays quiet.

**Acceptance criteria**
- AC-1 Given I am on the Look block, when I view it, then a music switch is shown, on by default, with a label that is not colour alone
- AC-2 Given I turned it off and published, when a Visitor opens the link, then no track is requested and no music control is shown
- AC-3 Given the museum is published, when I open the edit page, then I can turn the switch on or off with the same rules as a theme change (FR-127)

##### US-100: Quiet by default under reduced motion (FR-133, Should; depends on TQ-14)
As a Visitor who asked my device to reduce motion, I want the music to start muted, so that nothing unexpected adds to my experience.

**Acceptance criteria**
- AC-1 Given the device requests reduced motion and I have never used the music control, when I tap Start, then no sound plays and the control shows the muted state
- AC-2 Given the same device, when I activate the control once, then the music fades in over 0.5 seconds
- AC-3 Given the same device and I have unmuted, when I reload, then the music starts (my choice wins over the device setting)
- AC-4 Given reduced motion is not requested, when I tap Start, then US-95 AC-2 applies

### 4.4 Coverage check (DRAFT)

| Draft Must or Should | Covered by |
|---|---|
| FR-112, FR-113, FR-115 | US-82 |
| FR-114 | US-83, US-84 |
| FR-116, NFR-40 | US-85 |
| FR-117, FR-118 | US-84 |
| FR-119 | US-86 |
| FR-120 | US-87 |
| FR-121, NFR-38 | US-88, US-86 AC-3 |
| FR-122 | US-91 |
| FR-123, NFR-41 | US-92 |
| FR-124, NFR-36, NFR-37 | US-89 |
| NFR-39 | US-90 |
| FR-125, FR-127 | US-93 |
| FR-128 | US-94 |
| FR-129, FR-131, FR-137 | US-95 |
| FR-130, FR-135 | US-96 |
| FR-132, NFR-42 (and NFR-37 for music) | US-97 |
| FR-136 | US-98 |
| FR-134 (Should) | US-99 |
| FR-133 (Should) | US-100 |
| FR-126 (Won't) | None, by design |

Every draft Must has at least one story. Draft stories US-82 to US-100 each link to a draft requirement.

Story map (DRAFT):

| Release | Stories |
|---|---|
| Themes release 1 (MVP) | US-82, US-83, US-84, US-85, US-86, US-87, US-88, US-89, US-90, US-93, US-94 |
| Themes release 1, music (may split off, TQ-17) | US-95, US-96, US-97, US-98 |
| Themes release 1, if time allows | US-91, US-92, US-99, US-100 |
| Later | The candidates in 3.3 |

### 4.5 Changing the theme after publishing: the smallest change and its edge cases

| Point | Position |
|---|---|
| Where | The edit page `#/edit/:editToken`, a Look block under the share link card and above Delete. Same tiles and thumbnails as the builder chooser (FR-115), no 3D canvas on the edit page (TQ-18). A short line under the confirm button: "People who open the link after this will see the new look." |
| What is sent | One new `manage-museum` action that carries the edit token and a theme id and writes only the `theme` value. It touches no photo, no position, no caption and no date. The architect decides the name and the contract. Using `publish` instead would need the whole document and 1 to 20 ready photos and could be refused as space-full; it is the alternative, not my recommendation (architect question AQ-2) |
| Kept | Share link, edit link, photos, captions, names, characters, messages, `published_at`, `expires_at` and the end date on the page (FR-127) |
| Expiry | Not extended and not shortened. A theme change is an edit, not a re-publish and not a new publish; NFR-16 (b) holds. I raise no question on this: the user's 7-day promise (18/11/2026) is firm. Say so if you want otherwise |
| Expired or deleted | The edit link returns the uniform not-found answer (architecture 7.4), the page shows the shared not-found screen, nothing is stored |
| Space full | Allowed (FR-127, FR-107): the write is under 40 bytes and uses no storage |
| Recipient mid-visit | Keeps the old look until reload; no polling (egress cost, Supabase Free), no notice (FR-128). Reason: a theme swap while walking would change walls, lights and music under the Visitor, and the scene would have to rebuild materials live |
| Recipient opening later | New look on the next load. `get-museum` is not cached by the app, so 5 seconds is a generous margin (my figure; the architect confirms no cache sits in front of it) |
| Stale builder draft | If the Creator re-publishes from a builder draft on the device that holds an older theme, the publish wins (US-94 AC-6). The builder cannot know about the edit-page change. Acceptable because re-publish sends the whole document by design |
| Two quick changes | Last accepted write wins (US-94 AC-4) |
| Same theme chosen | Confirm disabled; no request (US-93 AC-1) |
| Abuse and limits | The existing `manage-museum` limits apply (120 a minute per client, 600 an hour per museum, 20 misses per 10 minutes) |
| Documents that change | Design spec 2.1 and a new edit-page section; `docs/api.md` and the contract (new action); architecture 7.3 and 7.4; the mock API; requirements FR-51 note |

## 5. Constraints with figures

### 5.1 Bundle (NFR-27)

| Item | Figure | Source and label |
|---|---|---|
| Limit | Combined 3D code at most 1,000 kB minified (`three-*` plus `scene-shared-*`) | NFR-27 (requirements v0.8.2) |
| Today | 988.1 kB, headroom 11.9 kB | `docs/performance.md` part I5 (27/11/2026), tech lead re-checked. I did not re-run it |
| Iteration 6 estimate | R3F removal frees about 180 kB. The tech lead's figure is 182 kB minified (57 kB gzip); `docs/performance.md` I5.7 gives about 806 kB and about 194 kB headroom, before the cost of the plain three.js replacement code | Estimate, Not verified. Measure from the first iteration 6 build |
| Need for themes | The theme engine plus four theme tables: about 10 to 20 kB minified (my estimate, Not verified) | Would use all of today's 11.9 kB headroom or more, which is the first reason to build after iteration 6 |
| Draft limit | Themes add at most 40 kB to the combined figure measured at the end of iteration 6 (NFR-36 (b)) | Mine. The architect decides whether per-theme data may sit in lazy chunks. If it does, the guard must still count the engine code and must not be used to step around NFR-27 |

### 5.2 Asset weight per theme

| Budget | Limit | Source |
|---|---|---|
| First view total, excluding photos | 1.5 MB or less (requirement NFR-4: under 10 MB); about 0.45 MB gzipped today | Architecture section 12; `docs/performance.md` |
| Welcome screen JS | 120 kB gzipped; 98.1 kB today | `docs/performance.md` I5.1 |
| Today's look | Procedural, no download | Architecture 6.11 |
| Per theme, my draft | At most 250 kB compressed for one theme's own assets; thumbnails at most 30 kB each (4 tiles at most 120 kB, loaded with the chooser, not with the Visitor's route); all theme files in the build at most 1 MB; a Visitor loads one theme | NFR-36. Procedural first, so most themes should cost 0 kB of textures |
| Environment maps | None by default. The look generates one on the High tier already. Any new one counts in the 250 kB | Architecture 6.11 |
| GPU memory | 100 MB budget (architecture 12), 128 MB mobile. Photos alone use 79.1 MB on High and 19.8 MB on Low for 20 photos (`docs/performance.md` part B). The memory used by Classic's procedural textures is **not measured separately**, so the performance-optimiser must measure it before any theme work | Draft: non-photo textures at most 15 MB on High, 6 MB on Low |
| Licensing | Any texture or map must be licensed for commercial use (A-11). No third-party image set is assumed | A-11 |
| Music, per track (v0.2) | One AAC-LC (M4A) file, 60 seconds plus or minus 5, at most 400 kB (about 48 kbps stereo), -20 LUFS plus or minus 1 LU, true peak -1 dBTP or lower; loaded after scene-ready; 4 files at most 1.6 MB in the build; a Visitor loads one | NFR-42. My figures, Not verified. Not counted in the 1.5 MB first view or the 250 kB theme figure |
| Decoded audio memory | A decoded 60 s, 44.1 kHz, stereo, 32-bit buffer is about 21.2 MB (60 x 44,100 x 2 x 4 bytes); mono is about 10.6 MB. Draft limit 12 MB. This is system memory, not the 100 MB GPU texture budget, but a phone has both | NFR-42 (f); my arithmetic; the real cost is V-1. Architect question AQ-1 |

### 5.3 Load time and frame rate on phones (NFR-1 to NFR-8)

| Target | Figure | Source |
|---|---|---|
| Welcome screen interactive | 5 seconds on 4G (NFR-2); 1,144 ms measured on the proxy profile (mock build, 4G, 4x CPU, median of 3) | NFR-2; `docs/performance.md` A.3 |
| Scene ready | 8 seconds on 4G (NFR-3); 2,343 ms measured on the proxy profile | NFR-3; `docs/performance.md` A.3 |
| Draft theme cost | At most 500 ms above Classic | NFR-37 |
| Frame rate | 60 FPS reference laptop, 30 FPS reference phone, Low tier included (NFR-1, NFR-28) | Requirements |
| Draw calls | 120 or fewer (18 to 21 for the shell today, 3 per character) | Architecture 12. Draft: at most 20 above Classic |
| Triangles | 150,000 or fewer (about 40,000 at 20 photos today). Draft: at most 20,000 above Classic | Architecture 12 |
| Real devices | Not measured on any real phone (V-1, V-2) | Backlog. Themes multiply an unverified claim by 4 |

### 5.4 Storage and egress on Supabase Free

- Themes are client-side assets on GitHub Pages. They are not per-museum uploads.
- Supabase holds one short text value per museum (the `theme` column already exists, `check (char_length(theme) <= 32)`). That is under 40 bytes, against about 16 MB for a full museum (NFR-32 (e)).
- Theme files are served by Pages, so they use none of Supabase's about 5 GB monthly egress or 1 GB storage (third-party figures, unconfirmed: Q-34, V-7). The 80% space-full line (FR-104) and the capacity arithmetic do not change.
- GitHub Pages has its own published-site and bandwidth limits (about 1 GB site size and about 100 GB a month from memory of GitHub's documentation). I did not check them today: Not verified. The draft limit of 1 MB for all theme files is far under 1 GB.
- No third-party host for textures or maps, so no new CSP entry (NFR-13).
- Music (v0.2): 4 files, at most 1.6 MB in total, are static files in the Pages build, so they use none of Supabase's storage or egress. One play downloads about 400 kB at most. If GitHub Pages' soft bandwidth limit is about 100 GB a month (from memory, Not verified), 400 kB a play is about 250,000 plays a month, far above the capacity in NFR-32 (about 300 full visits a month on the free tiers). Pages serves a file with its own cache time, so a replaced track may be heard from a stale cache for a while; file names should carry a version (architect). If the site sets a content security policy, same-origin media must be allowed (devops-engineer, architect).
- The theme change after publishing writes under 40 bytes through the existing function: no new Supabase object, and it uses no storage, so the space-full line is not affected (FR-127).

### 5.5 Accessibility (WCAG 2.2 AA)

- Every themed Visitor surface has a recorded contrast pair list, as design spec 4.2 does for Classic today (NFR-38, US-88).
- Name labels already have a near-black fill and a near-white ring, and the design spec shows the worse of the two never falls below 3.8:1 over any wall luminance. They are independent of the wall, but the label must still be re-checked on each theme's floor and walls (US-86 AC-3).
- Reduced motion: a theme adds no motion. The dust motes already stop under reduced motion.
- Wayfinding must not depend on colour alone: a theme that tints the pools and the runner must keep them visible as light and shape (draft 1.5:1 figure, mine).
- Selected state in the chooser does not rely on colour alone (US-82 AC-2). Touch targets at least 44 by 44 CSS px (FR-81).
- Copy about themes follows FR-76 and NFR-23 (no gendered words, Australian English).
- Music (v0.2). The control is at least 44 by 44 CSS px, keyboard operable with a visible focus ring of at least 3:1, and a pressed-state button with an accessible name, so state is not colour alone (FR-130). Audio only starts after the Visitor's tap and can be silenced with one control, which meets the intent of WCAG 2.2 success criterion 1.4.2 Audio Control (Level A; the criterion concerns audio that plays automatically for more than 3 seconds; from my reading, Not verified). The tracks contain no speech or lyrics (FR-129). My reading, Not verified: criterion 1.2.1 (audio-only, prerecorded) asks for an alternative for information carried by audio, and decorative instrumental music carries none, so no captions or transcript are needed; the cheap safeguard is the control's description saying the track is instrumental with no words. The ux-ui-designer and qa-engineer confirm this reading before design approval; it is not a question for the user. Fades are audio changes, not motion, so they do not conflict with reduced motion. WCAG does not tie reduced motion to silence, so FR-133 is a product choice (TQ-14), not a compliance rule.
- Known limits I cannot fix in the app (Not verified, from memory): a phone's silent switch may silence web audio on iOS while the control shows "on"; and some in-app browsers refuse to play. FR-132 makes both fail quietly.

### 5.6 The accepted linen exceptions (FR-89, X-1 to X-5)

| Point | Position |
|---|---|
| What X-1 to X-5 are | A final class of character-edge cells under 3:1 against the linen wall only, at pixel ratio 1.5, accepted by the user on 11/11/2026 to keep the art direction |
| Classic | Unchanged. The exceptions stay for Classic and nowhere else. Classic's linen wall and dado are not lightened |
| New themes | They inherit no exceptions. Every cell on every backdrop must reach 3:1 (draft FR-120), unless the user accepts new exceptions in writing for a named theme (TQ-9) |
| What helps | The tech lead's scratch test of 11/11/2026 found that lightening the linen wall and dado by 25% in linear colour cleared all 13 linen cells, at the cost of the cream mount separating less from the wall. So lighter backdrops favour the outline. Morning Light is therefore the lowest risk |
| What worries me | A dark theme (Midnight) puts dark hair and dark outfits against dark walls, where the rim light does the work. Not measured. Festival's saturated coral walls are untested too. Both need a measurement before the look is fixed |
| Cost | Today's audit covers 5 backdrops (linen wall, oak floor, claret runner, finale wall, finale floor). With 4 themes it covers 20. QA should report the audit's run time per theme, because it can grow the verify phase |
| Method | Same test conditions as FR-89 (screen scale 3, canvas pinned at 1.5, first case discarded). Pixel ratio 1.0 is reported only |

### 5.7 Backward compatibility

- Museums and drafts published or saved before themes keep their current look through the default theme, Classic, id `default`.
- Draft FR-116, FR-117, NFR-40 and US-85 set this out.
- A theme removed from the chooser later must stay renderable for as long as a museum can use it: a museum lives 7 days from first publish, and a draft can be published up to 7 days after it was created, so the longest case is about 14 days after the theme leaves the chooser. After that, an unknown id falls back to Classic (draft FR-117), so old links never show an error.

## 6. Data and contract impact (in product terms)

What already exists, read from the code and documents:

| Where | What exists today |
|---|---|
| Museum document | `MuseumDocument.theme: MuseumTheme`, with `type MuseumTheme = 'default'` (`supabase/functions/_shared/contract.ts`) |
| Database | `museums.theme text not null default 'default' check (char_length(theme) <= 32)` (initial migration) |
| Server check | `validate.ts` accepts only `default` and otherwise says "Choose one of the available themes." |
| Draft on the device | `src/state/draft.ts` holds `theme: 'default'` |
| Architecture | `theme` row in the table in section 7.1 |

What would change:

| Need | Product-level statement |
|---|---|
| The museum document gains a theme choice | It already has the field. The list of accepted values grows from 1 to 3 or 4 |
| Old documents default | A document with `default` or no value shows Classic. No migration, no re-publish, no action from the Creator |
| The Visitor renders what the Creator chose | The visit reads the stored theme and renders it. An unknown id shows Classic with no error |
| The server refuses bad ids | A publish with an id outside the list fails validation and stores nothing |
| Preview shows it | The draft's current theme is what Preview renders |
| Contract owners | The architect writes the theme contract: the id list, where the single list lives, and the shape of a theme definition. The backend-developer changes the validator and `docs/api.md`. Whether `content_version` changes, and whether any migration is needed (I expect none), is the architect's call. Not verified |
| Documents that change | Requirements, stories, architecture (new section and ADR), design spec (per-theme tokens and contrast record), `docs/api.md`, the asset manifest |

## 7. Sequencing

### 7.1 Recommendation: agree with the tech lead. Build themes after iteration 6, as iteration 7

Reasons:

1. **Bundle headroom.** 11.9 kB left today against an estimated 10 to 20 kB for themes. Iteration 6 is estimated to free about 180 kB. Building first would force cuts, or a rushed chunk-splitting trick, on code that iteration 6 then rewrites.
2. **Build once.** 15 scene files use R3F hooks and 7 use R3F JSX (tech lead, 27/11/2026). Theme plumbing (materials, lights, background, ceiling, finale) lives in exactly those files. Building before iteration 6 means writing it twice.
3. **One thing changes at a time.** Iteration 6 should leave the look unchanged and prove it by the visual tests. If themes land in the same stretch, a visual change cannot be told apart from an engine regression. Classic's end-of-iteration-6 baseline becomes the reference for NFR-40.
4. **The verification gap is already large.** No real phone has been used (V-1, V-2, V-8). Each theme multiplies the unverified claims.

Arguments for going earlier, and why they do not win: demand around Valentine's Day (14/02/2027) is a reason to hurry, but past iterations took 5 to 9 calendar days (iteration 4: 5; iteration 3: 9), so iteration 6 and then themes can finish before February at that pace (a rough reading of two data points, Not verified). If the user wants a themed release by a fixed date, say so (TQ-10).

What can run alongside iteration 6 without touching its code: mood boards, palettes with contrast ratios, theme names and the chooser's design. These are documents only. That uses the ux-ui-designer, who has little to do in a no-visible-change engine swap, and it shortens iteration 7. The process runs one iteration at a time, so this needs the tech lead's and the user's agreement.

One request for iteration 6's design (to the architect, not a requirement): keep every scene colour and light value behind one look object (today `palette.ts` and the `--scene-*` tokens, with a drift test between them), and do not hard-code Classic's colours into new scene code. That makes themes a data change later.

### 7.2 How earlier backlog items interact

| Item | Interaction | Suggestion |
|---|---|---|
| Iteration 6 (plain three.js, user decision 27/11/2026) | Source of the bundle headroom and the new scene code. Not yet a backlog row (the tech lead plans to add it in phase 7) | Themes after it; see above |
| DEBT-1 (slim the builder preview's unused materials, 8 to 12 kB) | The preview builds floors, cone, motes and glow decals it never shows. If themes add per-theme materials to the same factory, the preview carries them all | Do DEBT-1 inside iteration 6 or at the start of themes. The character preview is not themed |
| CR-11 (time hints on the builder step list, FR-88, deferred) | A chooser adds a decision to step 2. If it became a fifth step it would change the stepper (FR-85) | Keep it inside step 2 (1.4). Revisit CR-11 with usability data that includes the chooser |
| V-1 (real phones: frame rate, memory, tiers), V-2 (Safari and Firefox frame rate), V-8 | Every theme adds a claim that only a proxy supports | Do V-1 once before themes on Classic, then re-run on the heaviest theme. Without a real phone, NFR-37 stays "Partly verified" |
| V-4 (Linux visual baselines never recorded) | Per-theme baselines multiply the images | Record Linux baselines before themes, so each theme's images are made once |
| DEBT-2 and NFR-35 (flaky tests; 10 consecutive green CI runs) | More tests per theme mean more flake exposure and a longer CI run | Keep each theme test to the smallest check. QA reports the added CI minutes |
| PERF-1 (retains about 49 DOM nodes and 0.4 MB heap per visit) | Switching between the preview and the visit loads and unloads theme assets | Draft NFR-37 requires flat texture counts after 15 minutes |
| C-11 (scene test hook gate) | Theme tests use the hook | Keep the gate (the hook stays off in production builds) |
| FR-46 (wall and frame colours, Could) | Overlaps a theme's colours | Keep as Could; revisit after the themes ship (TQ-12) |
| FR-42 (music) | Reworked by the user's answer (TQ-6): the track belongs to the theme. FR-42 and US-19 are reworded at phase 1 (4.2). Q-8 and A-11 apply | Reuse, do not duplicate (2.2) |
| FR-43 (confetti) | Neighbouring Should item | Stays separate (2.2) |
| FR-51 (edit after publish, Should), NFR-16 (b), CR-5 | The theme-only change is the first slice of FR-51. It must not extend the 7 days | FR-125, FR-127; FR-51 stays Should for everything else |
| FR-65 (settings panel mute), NFR-24, NFR-9 | Same `muted` state; gesture rule; in-app browsers | FR-130, FR-129, FR-132 |
| LEG-1 (legal review before launch) | Music licences are a new legal question | Add the music licences to LEG-1's scope (TQ-15) |
| CR-15, CR-16, CR-12 to CR-14, V-6, V-7, LEG-1 | No interaction | None |

## 8. Open questions for the user

Each can be answered in one line. If unanswered, the default applies. Answered questions keep their numbers and stay in place. Answered: TQ-1, TQ-3, TQ-6, TQ-7, TQ-10, TQ-11 (user, 27/11/2026). Still open: TQ-2, TQ-4, TQ-5, TQ-8, TQ-9, TQ-12, TQ-13 to TQ-18, and the two architect questions at the end.

- TQ-1: **ANSWERED, user, 27/11/2026: (b) "4 (Recommended)": Classic, Morning Light, Midnight, Festival.** (Question: how many themes in the first release? Options were (a) 3 including Classic, (b) 4 including Classic, (c) 6 or more. My recommendation was (b), with Festival the one to cut if the character audit or time runs short; that still holds.)
- TQ-2: Who chooses, and where in the builder? Options: (a) the Creator, on step 2 "Words", with Classic preselected, (b) the Creator, on a new fifth step "Look", (c) the Creator, on the Review step. Recommendation: (a). The step 2 live sample can show the theme's colours without 3D, and no step is added (G-1). Default if unanswered: (a), with the designer free to move it.
- TQ-3: **ANSWERED, user, 27/11/2026: (b) "Yes". This was NOT my recommendation (I recommended (a) no for now).** (Question: can the theme change after publishing? Options were (a) no, (b) yes, a "Change look" action on the Edit screen, (c) never.) Delivered by draft FR-125, FR-127, FR-128 and US-93, US-94, with the details in 4.5. The cost I raised (a small backend change, new tests, a second place that writes the theme) is accepted.
- TQ-4: Does a theme change the room layout or only the look? Options: (a) look only, (b) look plus cosmetic dressing (ceiling treatment, arch tops, trim, picture lights), with the layout, navigation and Guide identical, (c) different layouts per theme. Recommendation: (b). (c) is a separate, much larger project. Default if unanswered: (b).
- TQ-5: Theme or occasion? Options: (a) one choice called theme, named by mood, (b) two choices, a style and an occasion, (c) occasions only (Birthday, Anniversary, Memorial). Recommendation: (a), with an optional "good for" hint later. Default if unanswered: (a).
- TQ-6: **ANSWERED, user, 27/11/2026: (b) "Add theme music": each theme has ambient music. This was NOT my recommendation (I recommended (a) none).** (Options were (a) none, (b) one ambient loop per theme, (c) the Creator picks music separately.) Delivered by draft FR-129 to FR-137, NFR-42 and US-95 to US-100. The costs I raised (licences, download weight, iOS start-after-tap, a mute control) are now requirements; the licence is TQ-15.
- TQ-7: **ANSWERED, user, 27/11/2026: the Visitor still cannot switch theme (the user chose music, not the switch option), which is (a) and matches my recommendation.** (Options were (a) no, (b) yes in Settings, (c) light or dark variant only.) Recorded in FR-126.
- TQ-8: Names and look direction? Options: (a) accept Classic, Morning Light, Midnight and Festival as working names and looks, the designer may refine them, (b) give me your own names or reference images, (c) the designer proposes names and looks from the mood boards. Recommendation: (a). Default if unanswered: (a), with final names confirmed at the design approval.
- TQ-9: Must the new themes pass the character edge-contrast check (FR-89) with no exceptions? Options: (a) yes, no exceptions for any new theme, (b) allow exceptions per theme, as for the linen wall. Recommendation: (a). Without it a dark theme could ship with characters that blend into the walls. Default if unanswered: (a).
- TQ-10: **ANSWERED, user, 27/11/2026: (a) "Iteration 7, mood boards during 6 (Recommended)".** (Options were (a) iteration 7 with mood boards during iteration 6, (b) after iteration 6 with design starting only after it, (c) before iteration 6.) No release date was given, so none is assumed; the part of the question about a date such as 14/02/2027 is still unanswered and I treat it as "no fixed date". Mood boards are documents only and touch no iteration 6 code or scope.
- TQ-11: **ANSWERED, user, 27/11/2026: (a) yes, the ux-ui-designer may produce mood boards, palettes and contrast records (documents only) during iteration 6.** (Options were (a) mood boards first, (b) straight to the design spec, (c) 3D prototypes first.) For music, the mood boards should also name the mood of each track (a written description only; no audio is produced during iteration 6 unless TQ-15 is settled).
- TQ-12: What happens to FR-46 (custom wall and frame colours, Could)? Options: (a) leave it open and look again after the themes ship, (b) decline it in favour of themes. Recommendation: (a). Default if unanswered: (a).

New in v0.2 (from the answers of 27/11/2026):

- TQ-13: Can the Creator turn the music off for one museum? Options: (a) no, music is always on and the Visitor can mute, (b) yes, one switch next to the theme tiles, on by default, which also works on the edit page (costs one boolean in the document, one validator rule and story US-99). Recommendation: (b), because a quiet occasion should not depend on every Visitor finding the mute control, and it is the cheapest answer to the tone risk in 9.3. Default if unanswered: (b).
- TQ-14: Should music start muted when the device asks for reduced motion? Options: (a) no, music plays as for everyone, because reduced motion is about movement and WCAG does not tie it to sound, (b) yes, it starts muted and one tap on the music control starts it (draft FR-133, the Visitor's own choice wins afterwards). Recommendation: (b), as the safer default: unexpected silence costs one tap, unexpected sound costs more, and it matches how FR-62 treats the celebratory effect. I note this is a product choice, not an accessibility rule. Default if unanswered: (b).
- TQ-15: Where does the music come from, and who clears the licence? Options: (a) one royalty-free library licence that covers all 4 tracks for commercial use on a public website for at least 5 years with no attribution shown in the app, the terms read by the legal team under LEG-1, (b) original tracks composed for the product, with a written assignment of rights, (c) public-domain (CC0) tracks, each checked, (d) AI-generated tracks (not recommended: the licence terms and ownership are uncertain and I have not checked them). Recommendation: (a), or (c) if the user wants no cost; no option that needs attribution in the app (the app has no credits screen, and that would be a new requirement). Add the music licences to LEG-1's scope. No track enters a deployed build without a licence record (FR-136). Who answers: the user, with the legal team. Default if unanswered: nothing ships until a licence is recorded (see TQ-17).
- TQ-16: Should a recipient who already has the link open be told the look changed? Options: (a) no, the open visit keeps its look and the new one appears on reload (draft FR-128), (b) yes, a notice such as "This museum has a new look. Reload to see it", which needs the visit to check the server on a timer, so extra Supabase requests for every open visit. Recommendation: (a): the recipient is walking through a composed surprise, a notice interrupts it, and polling costs egress on the free tier (NFR-32). Default if unanswered: (a).
- TQ-17: If no licensed music is ready when the themes are ready, what ships? Options: (a) themes ship silent and music follows in a later release (the music group, FR-129 to FR-132, FR-135, FR-136, NFR-42, can be split off without touching the look), (b) hold the themes release until the music is ready, (c) plan the music as its own iteration after themes regardless. Recommendation: (a): it protects the themes from a legal wait. Default if unanswered: (a).
- TQ-18: What does the Creator see on the edit page to choose a new look? Options: (a) the same still thumbnails as the builder, a confirm button, and the existing way to open the share link in a new tab to check the result, (b) a live 3D preview of the real museum with the new theme on the edit page, which needs the full museum data and a WebGL canvas on a page that has none today and adds scene code to the edit route's bundle. Recommendation: (a), the smallest change; Preview in the builder already shows a theme properly. Default if unanswered: (a).

Questions for the architect (not the user), to be answered in phase 2:

- AQ-1: How is the track played so that decoded memory stays at or under 12 MB (NFR-42 (f))? A 60 second stereo decode is about 21.2 MB, so the options are streaming playback, a mono or lower-rate decode, or a shorter loop; and which one gives a gapless loop with AAC (encoder delay can cause a gap; NFR-42 and FR-131 require 20 ms or less). Recommendation: decide by a small spike on an iPhone-class device or the proxy profile before the format is fixed. Not verified by me.
- AQ-2: Is the theme change a new narrow action in `manage-museum` or a use of `publish`? Recommendation: a new action that writes only `theme` (4.5), because `publish` needs the full document and ready photos and can be refused as space-full. Also: where does `public/audio/` sit in the folder-ownership table, and who owns it? (It is not in the table today; I suggest the technical-artist for the files and the frontend-developer for the player.)

## 9. Rough size, agents and risks

### 9.1 Size

Very large. Estimate, low confidence, Not verified: bigger than CR-4 (9 calendar days) because three new complete looks each need design, art, a contrast record and a character audit. Past iterations took 5 days (iteration 4) and 9 days (iteration 3). v0.1 said about 1.0 to 1.5 times CR-4 for the looks alone. v0.2 adds two things:

| Added in v0.2 | Rough effect (my judgement, no data) |
|---|---|
| Change after publishing: a new narrow API action, mock, edit-page Look block, 2 stories with 13 criteria, design of one more block | About 0.1 to 0.2 of CR-4. Small, because the tiles, the validator list and the draft code are shared with the builder chooser |
| Theme music: 4 tracks to source, license and master, an audio player, the HUD control (design and build), loop and fade tests, loudness and size checks, a memory spike (AQ-1), a licence record, real-phone checks | About 0.3 to 0.4 of CR-4, plus a legal wait that is outside the team's control (TQ-15). The least predictable part, because no audio code exists and iOS and in-app browsers behave differently |

Planning figure: **about 1.5 to 2.0 times CR-4** (about 14 to 18 calendar days at the past pace; a rough reading of two data points). About 24 draft Musts (9.1 and 4.2) is more than twice the usual limit, which is why the music group has a named split (TQ-17) and a trimming order (4.2). The Festival theme, the dark Midnight theme and the music loop on iOS carry most of the uncertainty.

### 9.2 Agents and phases

| Phase | Agents | Work |
|---|---|---|
| 1 Plan | product-manager | Turn the approved proposal into requirements and stories (IDs from FR-112, NFR-36, US-82), update FR-41, US-18, FR-40, FR-42, US-19, FR-51, FR-65 and the MVP table (4.2), answer the open questions. Gate: user approves the scope. Before then, during iteration 6: mood boards only (TQ-11) |
| 2 Design (design heavy) | ux-ui-designer, architect. The technical-artist is needed for feasibility (procedural or texture, cost per theme) | **ux-ui-designer:** mood boards first (TQ-11), then per-theme tokens and the contrast record for every Visitor surface, the chooser tile and its states, thumbnails, the welcome, HUD and card accent rules, finale looks, Low tier looks. **architect:** the theme contract (id list, single source, theme definition shape), the asset pipeline (procedural or textures, where files live, how a theme chunk loads, how NFR-27 counts it), an ADR, validator and API changes, drift-test extension for per-theme tokens. Gate: user approves the design. The lifecycle lists only the architect and the designer in phase 2, so the tech lead must allow the technical-artist a feasibility spike |
| 3 Build | technical-artist (heaviest), scene-developer, frontend-developer, backend-developer, qa-engineer | **technical-artist:** materials, shaders, procedural patterns, any textures, per-theme Low tier variants and the shader constants that keep FR-89. **scene-developer:** theme plumbing, light and background, ceiling treatment, finale. **frontend-developer:** chooser, draft state, theme tokens on the Visitor screens. **backend-developer:** validator list, the theme-only `manage-museum` action, `docs/api.md`, tests. **frontend-developer (also):** edit-page Look block, the music control and the audio player. **technical-artist (also):** the music files, if the tech lead assigns them (section 9.3). **qa-engineer:** smoke test, the audio spy and loudness checks |
| 4 Verify | performance-optimiser, qa-engineer | Per-theme bundle, assets, GPU memory, load and frame time. QA's FR-89 audit per theme, visual baselines per theme, e2e |
| 5 Review | architect, Tech Lead | Contract and budgets |
| 6 Release | devops-engineer | Bundle check update, Pages size, deploy (needs the user's separate approval) |
| 7 Operate and learn | Tech Lead, product-manager | Retrospective and backlog |

### 9.3 Main risks

| Risk | Why it matters | Mitigation |
|---|---|---|
| Character edge contrast fails on a new theme | FR-89 is a Must and the linen exceptions took a user decision after two fix rounds. Dark and saturated backdrops are unmeasured | Build light themes first; measure Midnight and Festival backdrops with a scratch audit during design; TQ-9 |
| Bundle or memory budget breaks | 11.9 kB headroom today; photos use 79.1 of 100 MB on High; Classic's procedural texture memory is unmeasured | Build after iteration 6; procedural first; measure Classic's memory first; draft NFR-36 and NFR-37 |
| Scope creep into more sound, layouts or occasions | "Style and theme" can grow without a boundary; music invites a volume slider, sound effects and a track picker | The out-of-scope list (3.2) and FR-126; TQ-4, TQ-5, TQ-7 |
| Music licence is wrong or missing | A-11 needs commercial use on a public website; an uncleared track is a legal exposure on a live product, and the app has no credits screen for attribution | FR-136: no track without a recorded licence; TQ-15; add to LEG-1; TQ-17 lets the themes ship silent |
| Audio start fails on iOS or in an in-app browser | Autoplay rules (NFR-24, NFR-9); the silent switch may mute web audio while the control says "on" (from memory, Not verified) | Start only after the Start tap; fail quietly (FR-132); real-phone check V-1; the control's state is honest where the browser reports a refusal |
| Audio memory and weight on a phone | A stereo 60 s decode is about 21.2 MB on top of photos and textures; a 400 kB download on 4G | NFR-42 (d) and (f); AQ-1 spike; the track loads after scene-ready |
| Gap or click in the loop | AAC encoders add padding that can open a gap | 20 ms limit (FR-131); waveform check plus listening check; AQ-1 |
| A theme change after publishing breaks the 7-day promise or the share link | The edit page now writes to a published museum | FR-127 and US-93 AC-3 compare the stored row before and after; narrow action (AQ-2); same token checks as every manage action |
| A recipient is confused by a changed museum | A recipient who reloads sees a different look and music | The Creator's confirm line says so; the open visit never changes (FR-128); TQ-16 |
| Tone on a sensitive occasion gets worse with music | Sound is more intrusive than colour | A quiet Morning Light track; TQ-13 (off switch); TQ-14 (muted under reduced motion) |
| Too many Musts at once | 24 draft Musts | The trimming order in 4.2; the split in TQ-17 |
| Test and CI growth | 4 themes times the audit, visual baselines and e2e; flaky-test history (DEBT-2, NFR-35) | Smallest checks per theme; record Linux baselines first (V-4); QA reports minutes |
| Taste rework | A look the user dislikes found late costs a build round | Mood boards first (TQ-11) and the design approval gate |
| Unverified phone performance | No real phone has been used (V-1, V-2) | Do V-1 before themes; keep the Low tier variants; state "Partly verified" honestly |
| Wrong tone on a sensitive occasion | A celebratory look or finale on a sad occasion | Mood-named themes, no confetti in themes (FR-122), a quiet theme (Morning Light) |
| Unknown or retired theme id shows an error | Old links and old cached builds | Draft FR-117: Classic fallback, server refuses bad ids |
| Licensing of textures or maps | A-11 needs a commercial licence for anything used | Procedural first; record the licence for any file |
| Design heavy phase is now sound heavy too | There is no sound-designer agent and the lifecycle names none; the technical-artist owns `public/` assets but not audio | Phase 2: the tech lead names who sources and masters the tracks (the user may supply them under TQ-15); architect assigns `public/audio/` |
| Classic changes by accident | Existing museums would look different | NFR-40 and US-85, against the end-of-iteration-6 baseline |

## 10. Verification of this proposal

| Check | Result | Label |
|---|---|---|
| Existing IDs used (FR-111, NFR-35, US-81, Q-48, A-44, CR-16) | Read from requirements v0.8.2, stories v0.8.2 and the backlog | Verified by reading |
| FR-41, FR-42, FR-43, FR-46, US-18 to US-20 exist and are unbuilt | Read the requirements and stories; searched `src/` for audio and theme code | Verified by search and reading |
| No audio plays today | Searched `src/` outside tests for `AudioContext`, `new Audio`, `<audio`; only a `muted` flag in `src/state/settingsStore.ts` | Partly verified (search, not a run of the app) |
| The `theme` field exists end to end and only accepts `default` | Read `contract.ts`, `validate.ts`, the initial migration, `draft.ts` | Verified by reading |
| Bundle figures (988.1 kB, 11.9 kB, 182 kB) | Copied from `docs/performance.md` I5 and the project status; not re-run | Not verified by me |
| The 180 to 194 kB freed by iteration 6 | Estimate in the documents | Not verified |
| Budgets I proposed (40 kB, 250 kB, 30 kB, 15 MB and 6 MB, +20 draw calls, +20,000 triangles, +500 ms, 5%, 1.5:1) | My figures, to be confirmed by the performance-optimiser and designer | Assumptions |
| GitHub Pages limits | From memory of GitHub's documentation | Not verified |
| Effort estimate (1.5 to 2.0 times CR-4) | From two past iterations plus my judgement for the added work | Not verified, low confidence |
| Audio figures (60 s, 400 kB, 48 kbps, -20 LUFS, -1 dBTP, 20 ms loop gap, 2 s fade, 500 ms mute, 12 MB decoded, 1.6 MB total, 6 kB player) | My assumptions. The two sums (360 kB at 48 kbps for 60 s; about 21.2 MB for a 60 s, 44.1 kHz, stereo, 32-bit decode) I calculated by hand and re-did once | Assumptions; arithmetic checked by hand only |
| Music and the existing requirements | Read NFR-24, FR-42, FR-65, A-11, Q-8, FR-62 in requirements v0.8.2 and the `muted` field in architecture 8; they are reused, not duplicated (2.2, 4.2) | Verified by reading |
| Edit page and API facts (`manage-museum` actions, `publish` needs 1 to 20 ready photos, `expires_at` is never extended, expired links return the uniform 404, edit page is view, copy, delete) | Read architecture 7.3, 7.4 and the screen table, and design spec 2.1 | Verified by reading |
| WCAG 1.2.1 and 1.4.2 readings; iOS silent switch and Opus support; GitHub Pages limits | From memory | Not verified |
| Behaviour in a browser (autoplay, fades, loop) | Nothing was run; there is no audio code | Not verified |
| `npm run format:check` on this file | I have no command-line tool | Not verified (tech lead to run) |
