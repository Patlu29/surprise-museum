# Proposal: museum themes (backlog CR-17)

Status: PROPOSED. Nothing in this file is approved, scheduled or part of `requirements.md` or `user-stories.md`. Version 0.1 | 27/11/2026 | Owner: product-manager | Planning ahead; written during iteration 5, phase 4 Verify. No iteration 5 document, requirement, story or backlog row is changed by this proposal.

The draft requirements (section 4) are marked DRAFT. They move into `requirements.md` and `user-stories.md` at phase 1 of the iteration that takes this on, and only after the user approves the plan. Draft IDs may shift at that point if another iteration uses them first (iteration 6 is likely to add some).

## 0. Summary

| Item | Recommendation |
|---|---|
| Model | One concept, a **theme**: a named look pack chosen by the Creator, one per museum. Named by mood, not by occasion. No separate "occasion" choice in the first release |
| Chosen by | The Creator, in the builder, before publishing. Classic is preselected, so choosing is optional |
| What a theme changes | Wall, floor, runner, trim, ceiling treatment, frame colours, light and background colour, the finale's light and particle colours, and a small set of accent colours on the Visitor's screens |
| What a theme never changes | The generated layout, walking and the Guide's behaviour, the photos (always unlit), the characters and their outfits, the builder and home screens, and sound |
| First release | 4 themes: Classic (today's look, unchanged), Morning Light, Midnight, Festival. The 4th is the first to cut if time runs short (3 is the minimum) |
| Data | Almost nothing new. The museum document, the database column and the draft already carry a `theme` field that only accepts `default` today. The work is widening that list |
| Where assets live | Static files in the GitHub Pages build. Nothing new on Supabase |
| Sequencing | Agree with the tech lead: build after iteration 6 (plain three.js), as iteration 7. Docs-only design work (mood boards) can run alongside iteration 6 |
| Size | Large. Design heavy. Bigger than CR-4 for three new themes (estimate, low confidence) |
| Needs the user's answer before phase 1 | TQ-1 to TQ-12 in section 8. Defaults are given for each |

## 1. Problem and goal

### 1.1 Problem (read from the project documents, not from the user)

Every museum looks the same. The look is "A private view": a warm, candle-lit gallery with linen walls, oak floor, claret runner, brass and a claret finale room (`docs/design-spec.md` sections 1.1, 1.4 and 1.5). It suits a romantic gift. It does not suit every person or occasion the product is for (requirements section 3 names birthdays, anniversaries and family milestones). The Creator can change the photos, the words and the two characters, but not the room the Visitor walks through.

The requirements already point at the gap. FR-41 (Should) says the Creator can choose one of at least 3 museum themes, and US-18 is its story. FR-46 (Could) says wall and frame colours. Neither was built. CR-4 listed new themes as out of scope (FR-94) so that polish could finish first. ADR 0009 says themes "can vary materials, ceiling and lighting, and doorway offsets" without changing the layout contract.

### 1.2 What the user told me, and what I assumed

| Said by the user (27/11/2026) | Assumed by me (needs the user's answer or default) |
|---|---|
| "next major thing we're gonna build is now we have a static design of musum, we're gonna change that as multiple styles and theme: PO plan for it" | Everything else in this file. In particular: the Creator chooses, per museum, in the builder; the first release has 4 themes; a theme changes the look and not the layout; no sound; the Visitor cannot switch; the names and looks in section 3 |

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
| After publishing | Not changeable in the first release (TQ-3). The Edit screen offers view, copy and delete only (design spec 2.1), and edit-after-publish (FR-51, Should) is not built | A small "change look" action is possible later (draft FR-125, Could) |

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
| Ambient sound | (a) None. (b) One ambient loop per theme. (c) The Creator picks music separately (FR-42) | **(a) for the first release.** Checked: no sound plays today. A search of `src/` for `AudioContext`, `new Audio` and `<audio` finds nothing; the settings store holds a `muted` flag and nothing reads it for playback, and section 4 step 1 of the requirements says "Tapping Start also enables sound" with nothing behind it. Sound brings licensing (A-11), extra download weight, a start-after-tap rule on iOS and in in-app browsers (NFR-24, NFR-9), pausing in the background, and a visible mute control (FR-65). FR-42 and US-19 (music, Should) stay as they are. The theme definition should have room for a track later |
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

- Sound of any kind (ambient, per-theme or music; FR-42 and US-19 stay separate and unbuilt)
- Confetti or any celebration effect (FR-43)
- Different layouts, extra rooms, an outdoor scene, changes to doorways or colliders
- The Visitor switching theme
- Per-picture or per-room themes
- Custom colours or user-uploaded textures (FR-46 stays Could)
- Themed character outfits or accessories
- A themed builder or home page
- A moving day cycle, weather, or any new animation
- Changing the theme after publishing (draft FR-125, Could)
- Seasonal themes and an "occasion" choice

### 3.3 Candidate later additions

| Candidate | Note |
|---|---|
| Seasonal themes (Valentine's Day, Christmas, Autumn) | A-13 says demand spikes around Valentine's Day, birthdays and Christmas. A seasonal theme is a normal theme once the pipeline exists (draft NFR-41). Christmas 2026 is not reachable (4 weeks away); Valentine's Day is 14/02/2027 |
| Seaside, Garden, Winter, Retro | More moods |
| A "good for" hint on each tile | Could. Bridges the mood and occasion gap |
| Change the look from the Edit screen | Draft FR-125; fits with FR-51 (edit after publish) |
| Per-theme ambient sound, or a default track per theme | After FR-42 and licensing (A-11) |
| A themed frame shape set, themed props | After the budgets are measured |
| Different layouts (circular room, open plan, garden) | A separate project: it changes ADR 0009, navigation, the Guide and every layout test |
| Custom colours inside a theme (FR-46) | Only after the first themes ship |
| Themed outfits | Only with a new character audit |

## 4. DRAFT requirements and user stories

**DRAFT. Not added to `requirements.md` or `user-stories.md`.** Format follows the project's documents. Source for every item below is the product-manager's assumption (1.2), not the user's words, except where it quotes an existing requirement.

IDs continue from the current highest: FR-111, NFR-35, US-81, Q-48, A-44 (requirements and stories v0.8.2). New epic: **E12 Museum themes**. In this proposal the new questions are numbered TQ-1 to TQ-10 so they do not collide with existing Q-numbers; they get Q-49 onward at phase 1 (TQ-1 to TQ-12 are listed in section 8).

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
| FR-125 | C | The Creator can change the theme of a published museum from the Edit screen with the edit link. The change does not extend the 7 days (NFR-16 (b)) and needs no re-upload | API, e2e (US-93). Needs a small backend change |
| FR-126 | W | Not in this release: the Visitor choosing or switching a theme; per-theme sound; layouts that differ between themes; themed outfits; custom colour pickers (FR-46); per-picture or per-room themes; a day cycle or weather; a themed builder; user-uploaded textures | None |

### 4.2 Draft non-functional requirements

| ID | Pri | Area | Requirement (DRAFT) | Verification |
|---|---|---|---|---|
| NFR-36 | M | Bundle and asset weight | (a) NFR-27 is unchanged: the combined 3D code (`three-*` plus `scene-shared-*`, or whatever iteration 6 names its chunks) stays at 1,000 kB minified or less. The theme engine code counts in it. (b) The themes feature adds at most 40 kB minified to the combined figure measured at the end of iteration 6 (my estimate of the need is 10 to 20 kB, doubled for margin; not verified). (c) A Visitor downloads only the chosen theme's own assets (textures, data), at most 250 kB compressed, and requests no other theme's assets. (d) A theme thumbnail is at most 30 kB. All theme files in the build total at most 1 MB. (e) The first view stays within 1.5 MB (architecture) and NFR-4 (10 MB). (f) The builder's JS before the preview canvas stays within 120 kB gzipped | `check-bundle-size.mjs`; performance-optimiser audit; network capture of one visit per theme |
| NFR-37 | M | Frame rate, load and memory per theme | For every theme: NFR-1 holds (60 FPS on the reference laptop, 30 FPS on the reference phone, including the Low tier, over 60 seconds in a 20-picture museum with at least 5 Guide presentations); the scene is ready within 8 seconds on 4G (NFR-3) and no more than 500 ms later than Classic (median of 3 runs, the method in `docs/performance.md`); draw calls are at most 120 and triangles at most 150,000 (existing budgets) and at most 20 draw calls and 20,000 triangles above Classic at 20 pictures; textures that are not photos total at most 15 MB on High and 6 MB on Low, so the total stays within 100 MB (GPU texture budget); after a 15-minute session texture and geometry counts are flat (NFR-6, PERF-1) | performance-optimiser measurement on the reference profile and `renderer.info`; real phones are V-1 |
| NFR-38 | M | Accessibility per theme | For every theme, every text and component pair on the Visitor's surfaces is recorded with its measured contrast ratio (design spec 4.2 per theme): text at least 4.5:1, component boundary and focus ring at least 3:1 (WCAG 2.2 AA, NFR-12, NFR-30). Name labels and captions stay at least 4.5:1 against their backing over every wall and floor of the theme. The standing pools and the podium ring contrast with the floor around them by at least 1.5:1 (my figure; the designer confirms). A theme adds no motion beyond what Classic does under reduced motion (FR-62). No theme uses colour alone to show a state | Designer's contrast record; automated contrast test of computed styles; manual check |
| NFR-39 | M | Free-tier cost | Themes are static files in the GitHub Pages build. No new Supabase table, bucket, function, secret or per-museum file. The theme costs at most 40 bytes per museum document. No request to another domain (NFR-13, CSP). The 7-day life, the capacity arithmetic in NFR-32 (e) and the 80% space-full lines (FR-104) are unchanged | Diff review; document size test; CSP check |
| NFR-40 | M | Classic unchanged and old data safe | Classic renders as it does at the end of iteration 6, within the tolerance of the existing visual spec; share and edit links, the four builder steps and their order, and US-1 to US-81 criteria still pass with Classic selected. The document and draft change only by accepting more values for the existing `theme` field (extends NFR-29's rule) | Visual spec; full e2e suite; Deno and unit tests with old documents |
| NFR-41 | S | Cost of the next theme | A new theme is added by a theme definition, its assets, its thumbnail, the id list and tests, with no change to scene controllers, navigation, the Guide or the layout code. The list of theme ids is single-sourced: a test fails if the frontend, the scene and the validator disagree | Diff review when the 4th theme is added; unit test |

Must count: 9 functional (FR-112 to FR-120) and 5 non-functional (NFR-36 to NFR-40), 14 new Musts (the project total would go from 90 to 104). That is above the usual limit of about 10. Each was challenged: FR-112 to FR-114 are the feature itself; FR-116 and FR-117 and NFR-40 protect existing museums and the Visitor from errors; FR-118 protects the layout and the Guide; FR-119, FR-120, NFR-36 to NFR-39 are existing guard rails (FR-40, FR-89, NFR-27, NFR-1 to NFR-8, NFR-12, NFR-32) extended to each theme. Trimming order if the iteration must shrink: FR-115 thumbnails to Should (names and descriptions stay), then NFR-38's pool and ring figure to Should. Nothing else can come out without breaking an existing Must.

Changes needed to existing text at phase 1 (not made now): FR-41 and US-18 rewritten in place (the new IDs refine them, no renumbering); FR-40 reworded from "the default theme" to "every theme"; the section 5 table row "One default museum theme ... Multiple themes (Release 2)"; FR-94 and the out-of-scope CR-4 line are CR-4 only and need no change.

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

##### US-93: Change the look after publishing (FR-125, Could)
As a Creator, I want to change the look after I have published, so that I do not have to rebuild the museum.

**Acceptance criteria**
- AC-1 Given I open my edit link, when I choose a different theme and confirm, then the next time a Visitor opens the share link it shows the new theme
- AC-2 Given I change the theme, when the museum's end time is read, then it has not changed (NFR-16 (b))
- AC-3 Given a wrong or missing edit token, when the change is sent, then it is refused and the theme is unchanged
- AC-4 Given the change fails, when I see the result, then the old theme is still in place and I see a message with Try again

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
| FR-125 (Could) | US-93 |

Story map (DRAFT):

| Release | Stories |
|---|---|
| Themes release 1 (MVP) | US-82, US-83, US-84, US-85, US-86, US-87, US-88, US-89, US-90 |
| Themes release 1, if time allows | US-91, US-92 |
| Later | US-93, and the candidates in 3.3 |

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

### 5.5 Accessibility (WCAG 2.2 AA)

- Every themed Visitor surface has a recorded contrast pair list, as design spec 4.2 does for Classic today (NFR-38, US-88).
- Name labels already have a near-black fill and a near-white ring, and the design spec shows the worse of the two never falls below 3.8:1 over any wall luminance. They are independent of the wall, but the label must still be re-checked on each theme's floor and walls (US-86 AC-3).
- Reduced motion: a theme adds no motion. The dust motes already stop under reduced motion.
- Wayfinding must not depend on colour alone: a theme that tints the pools and the runner must keep them visible as light and shape (draft 1.5:1 figure, mine).
- Selected state in the chooser does not rely on colour alone (US-82 AC-2). Touch targets at least 44 by 44 CSS px (FR-81).
- Copy about themes follows FR-76 and NFR-23 (no gendered words, Australian English).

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
| FR-42, FR-43 (music, confetti) | Neighbouring Should items | Stay separate (2.2) |
| CR-15, CR-16, CR-12 to CR-14, V-6, V-7, LEG-1 | No interaction | None |

## 8. Open questions for the user

Each can be answered in one line. If unanswered, the default applies.

- TQ-1: How many themes in the first release? Options: (a) 3 including Classic, (b) 4 including Classic, (c) 6 or more. Recommendation: (b), with Festival the one to cut if the character audit or time runs short. Default if unanswered: (b).
- TQ-2: Who chooses, and where in the builder? Options: (a) the Creator, on step 2 "Words", with Classic preselected, (b) the Creator, on a new fifth step "Look", (c) the Creator, on the Review step. Recommendation: (a). The step 2 live sample can show the theme's colours without 3D, and no step is added (G-1). Default if unanswered: (a), with the designer free to move it.
- TQ-3: Can the theme change after publishing? Options: (a) no, in the first release, (b) yes, a "Change look" action on the Edit screen (a small backend change, no extra days), (c) never. Recommendation: (a) now and (b) later with FR-51. The cost of (a) is that a wrong choice after sharing means rebuilding and re-uploading, which is why Preview must show the theme. Default if unanswered: (a).
- TQ-4: Does a theme change the room layout or only the look? Options: (a) look only, (b) look plus cosmetic dressing (ceiling treatment, arch tops, trim, picture lights), with the layout, navigation and Guide identical, (c) different layouts per theme. Recommendation: (b). (c) is a separate, much larger project. Default if unanswered: (b).
- TQ-5: Theme or occasion? Options: (a) one choice called theme, named by mood, (b) two choices, a style and an occasion, (c) occasions only (Birthday, Anniversary, Memorial). Recommendation: (a), with an optional "good for" hint later. Default if unanswered: (a).
- TQ-6: Sound? Options: (a) none in the first release, (b) one ambient loop per theme, (c) the Creator picks music separately (FR-42). Recommendation: (a). Sound needs licences, download weight and iOS handling, and nothing plays today. Default if unanswered: (a).
- TQ-7: Can the Visitor switch the theme? Options: (a) no, (b) yes, in Settings, (c) yes, but only between a light and a dark variant. Recommendation: (a). It is the Creator's composed gift, and a switch doubles what the Visitor can see and test. Default if unanswered: (a).
- TQ-8: Names and look direction? Options: (a) accept Classic, Morning Light, Midnight and Festival as working names and looks, the designer may refine them, (b) give me your own names or reference images, (c) the designer proposes names and looks from the mood boards. Recommendation: (a). Default if unanswered: (a), with final names confirmed at the design approval.
- TQ-9: Must the new themes pass the character edge-contrast check (FR-89) with no exceptions? Options: (a) yes, no exceptions for any new theme, (b) allow exceptions per theme, as for the linen wall. Recommendation: (a). Without it a dark theme could ship with characters that blend into the walls. Default if unanswered: (a).
- TQ-10: Sequencing and dates. Options: (a) themes as iteration 7, after iteration 6, with mood boards done during iteration 6, (b) themes after iteration 6 with design starting only after it, (c) themes before iteration 6. Also: is there a date to hit (for example Valentine's Day, 14/02/2027)? Recommendation: (a). Default if unanswered: (b), because (a) needs the tech lead's and your agreement to overlap.
- TQ-11: Should the ux-ui-designer produce mood boards first, as a checkpoint before any specification? Options: (a) yes: one board per theme (palette with measured contrast, material and light references, a written description, and an image of the entrance hall only if the designer can produce one) for you to pick from, (b) no, go straight to the design spec, (c) the technical-artist prototypes each look in 3D first. Recommendation: (a). It is the cheapest place to find out you dislike a direction, before any 3D work. Default if unanswered: (a).
- TQ-12: What happens to FR-46 (custom wall and frame colours, Could)? Options: (a) leave it open and look again after the themes ship, (b) decline it in favour of themes. Recommendation: (a). Default if unanswered: (a).

## 9. Rough size, agents and risks

### 9.1 Size

Large. Estimate, low confidence, Not verified: bigger than CR-4 (9 calendar days) because three new complete looks each need design, art, a contrast record and a character audit. Past iterations took 5 days (iteration 4) and 9 days (iteration 3). I would plan for about 1.0 to 1.5 times CR-4 for three new themes. The Festival theme and the dark Midnight theme carry most of the uncertainty.

### 9.2 Agents and phases

| Phase | Agents | Work |
|---|---|---|
| 1 Plan | product-manager | Turn the approved proposal into requirements and stories (IDs from FR-112, NFR-36, US-82), update FR-41, US-18, FR-40 and the MVP table, answer the open questions. Gate: user approves the scope |
| 2 Design (design heavy) | ux-ui-designer, architect. The technical-artist is needed for feasibility (procedural or texture, cost per theme) | **ux-ui-designer:** mood boards first (TQ-11), then per-theme tokens and the contrast record for every Visitor surface, the chooser tile and its states, thumbnails, the welcome, HUD and card accent rules, finale looks, Low tier looks. **architect:** the theme contract (id list, single source, theme definition shape), the asset pipeline (procedural or textures, where files live, how a theme chunk loads, how NFR-27 counts it), an ADR, validator and API changes, drift-test extension for per-theme tokens. Gate: user approves the design. The lifecycle lists only the architect and the designer in phase 2, so the tech lead must allow the technical-artist a feasibility spike |
| 3 Build | technical-artist (heaviest), scene-developer, frontend-developer, backend-developer, qa-engineer | **technical-artist:** materials, shaders, procedural patterns, any textures, per-theme Low tier variants and the shader constants that keep FR-89. **scene-developer:** theme plumbing, light and background, ceiling treatment, finale. **frontend-developer:** chooser, draft state, theme tokens on the Visitor screens. **backend-developer:** validator list, `docs/api.md`, tests. **qa-engineer:** smoke test |
| 4 Verify | performance-optimiser, qa-engineer | Per-theme bundle, assets, GPU memory, load and frame time. QA's FR-89 audit per theme, visual baselines per theme, e2e |
| 5 Review | architect, Tech Lead | Contract and budgets |
| 6 Release | devops-engineer | Bundle check update, Pages size, deploy (needs the user's separate approval) |
| 7 Operate and learn | Tech Lead, product-manager | Retrospective and backlog |

### 9.3 Main risks

| Risk | Why it matters | Mitigation |
|---|---|---|
| Character edge contrast fails on a new theme | FR-89 is a Must and the linen exceptions took a user decision after two fix rounds. Dark and saturated backdrops are unmeasured | Build light themes first; measure Midnight and Festival backdrops with a scratch audit during design; TQ-9 |
| Bundle or memory budget breaks | 11.9 kB headroom today; photos use 79.1 of 100 MB on High; Classic's procedural texture memory is unmeasured | Build after iteration 6; procedural first; measure Classic's memory first; draft NFR-36 and NFR-37 |
| Scope creep into sound, layouts or occasions | "Style and theme" can grow without a boundary | The out-of-scope list (3.2) and FR-126; TQ-4 to TQ-7 |
| Test and CI growth | 4 themes times the audit, visual baselines and e2e; flaky-test history (DEBT-2, NFR-35) | Smallest checks per theme; record Linux baselines first (V-4); QA reports minutes |
| Taste rework | A look the user dislikes found late costs a build round | Mood boards first (TQ-11) and the design approval gate |
| Unverified phone performance | No real phone has been used (V-1, V-2) | Do V-1 before themes; keep the Low tier variants; state "Partly verified" honestly |
| Wrong tone on a sensitive occasion | A celebratory look or finale on a sad occasion | Mood-named themes, no confetti in themes (FR-122), a quiet theme (Morning Light) |
| Unknown or retired theme id shows an error | Old links and old cached builds | Draft FR-117: Classic fallback, server refuses bad ids |
| Licensing of textures or maps | A-11 needs a commercial licence for anything used | Procedural first; record the licence for any file |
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
| Effort estimate | From two past iterations | Not verified, low confidence |
| `npm run format:check` on this file | I have no command-line tool | Not verified (tech lead to run) |
