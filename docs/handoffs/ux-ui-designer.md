# Handoff: ux-ui-designer

## Update v2.2.1: finale footer at 320 by 568, 200% text (30/11/2026)

Iteration: 5. Phase: 4 Verify. Design spec is now v2.2.1. Only `docs/design-spec.md` (change note, 12.6.5, 13.7.1 new, 13.9, 13.14) and this note changed. No token, no requirement text, no `src/styles/` change.

### Decision
Combined rule in spec 13.7.1: (1) while the finale card is open and the HUD is two-row (content width under 20 rem), the progress pill row is not displayed, so the card's top dock starts at about y = 70 instead of 120; (2) under a 22 rem card width the seal is hidden and the heading is `--text-lg`, clamped to 2 lines; (3) header, rule, "Read the whole note" and footer are fixed chrome, only the message scrolls, footer bottom at most 12 px above the screen bottom. Options (b), (d), (e) rejected with reasons in 13.7.1; (c) adopted in part, (a) adopted for the two-row HUD only. FR-110 and US-81 are not changed: they hold for the pills showing, and are tested with the card closed. Sum (estimate, Not verified): fixed chrome 346 px, room 486, 140 px left for the message (88 px if chrome is 15% taller; without part 1 only 90 and 38).

### Verification
| Check | Result | Label |
|---|---|---|
| Arithmetic in 13.7.1 | Hand-calculated from assumed 1.2 line heights and button heights | Partly verified |
| `hud-pills.spec.ts` and `finale-dock.spec.ts` do not read the pill or the heading while the card is open | Grep | Verified |
| How it looks and fits on Linux fonts | Nothing rendered or run | **Not verified** |

### Requests for other agents
- [open] frontend-developer: "Implement design spec 13.7.1 (v2.2.1). (1) Pass 'finale card open' to the HUD from the same store state that mounts `FinaleCard` (for example `data-finale` on `.hud`, derived in render, not set in an effect); in `visit.css`, inside `@container (width < 20rem)`, add `.hud[data-finale] .hud__pill-row { display: none; }`. Confirm the finale dock rectangle is measured from the real bar and recomputes when the bar's height changes (ResizeObserver or equivalent), so the card's first position is about y = 70 at 320 by 568 and 200% text; the row shows again in the same frame when the card closes. (2) In `.finale-card` under `@container (max-width: 22rem)`: `.finale-card__seal { display: none; }`, `.finale-card__heading { font-size: var(--text-lg); display: -webkit-box; -webkit-line-clamp: 2; line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }`. Keep the heading text whole in the DOM. (3) Keep header, rule, 'Read the whole note' and footer `flex: none`; only `.finale-card__body` scrolls; keep `max-height` bounded to 100% - rect.y - var(--hud-margin). Verify on Linux (Playwright with the CI fonts) at 320 by 568, 200% text, largest caption size, longest message: footer bottom at most 556 px, body at least 80 px tall."
- [open] qa-engineer: keep the assertions of `cr4-visit.spec.ts:322` unchanged (do not loosen); add (i) card top between 60 and 80 px and `.hud__pill-row` hidden while the card is open, visible again after Keep exploring, (ii) footer bottom at most 556 px on desktop-chromium, mobile-chromium and mobile-webkit, (iii) at 360 by 640 and 390 by 844 the pill stays visible with the card open. Other 320 px, 200% finale position checks may move up about 50 px.
- [open] scene-developer: open question 4 of 13.13 is now partly eased for the finale (bar is one row while the card is open), but a caption strip at the top dock still sits about 50 px lower at 200% text on a two-row bar.

### What QA should check on screen (Not verified)
- Heading at 320 by 568, 200%, a 24-character Guide name: two lines with an ellipsis, readable, no seal; full name read by a screen reader.
- The pill row comes back after Keep exploring without a jump; no layout shift of the card on open.

## Update v2.2: iteration 5, space full and visual fixes (26/11/2026)

Iteration: 5 (Feature and fixes; space full FR-104, FR-106, FR-107 and the visual fixes FR-108 to FR-111). Phase: 2 Design, experience-design step (approval A2 follows). Nothing committed.

### Summary
Design spec is now v2.2. All new design is in a new section 13; sections 2.1, 2.3, 3.5, 5.4, 5.5, 5.7, 5.14, 6.9, 7.10, 8.3, 8.4, 10, 11, 12.1, 12.4.3, 12.5.4, 12.6.1, 12.6.5 and 12.6.8 were edited only where a statement became wrong, each with a pointer to 13. No token was added, so `src/styles/tokens.css` is untouched. Purge health (US-72, US-73) has no UI and the spec does not mention the keep-alive.

### Files changed
- `docs/design-spec.md`: version, change note, contents, the edits above, and new section 13 (13.1 who sees what, 13.2 the message, 13.3 waiting row and Publish, 13.4 states, 13.5 copy, 13.6 US-77, 13.7 finale dock, 13.8 labels, 13.9 HUD pills, 13.10 tokens and contrast, 13.11 contract needs, 13.12 tasks, 13.13 coverage and open questions, 13.14 decisions). I also removed a stray backtick at the very end of the old file.
- `docs/handoffs/ux-ui-designer.md`: this section.

### Verification
| Check | Result | Label |
|---|---|---|
| Copy of 13.5 against US-75 AC-1 and AC-2: four sentences of 8, 13, 15 and 17 words; no digit; none of "storage", "database", "egress", "quota", "limit", "error"; no gendered pronoun | Counted and read by hand; a unit test should repeat it (13.12) | Partly verified |
| Search of the spec for each value I changed ("gaps may fall", "Bottom-docked", "placement function in 3.5", the 4 px drop, "If you close it") | Remaining hits are the intended pointers or the conflict log in 13.13 | Verified (Grep) |
| Every token used in section 13 exists in `tokens.css`; no token added, none removed, so the 4.1 table and the file still match | Read against `tokens.css` | Verified |
| Layout sums for the message at 360 by 640, 320 by 568, 640 by 360, 844 by 390, 390 by 844, 768 by 1024 and 1280 by 720 at 100% and at 200% | Arithmetic in 13.2 from estimated text widths | Partly verified (text widths are estimates; QA measures) |
| HUD two-row arithmetic at 320 by 568, 200% text (13.9), and that 360 by 640 and 390 by 844 stay one row | Arithmetic from estimated glyph widths | Partly verified |
| Contrast pairs for the message, the waiting row and the chip | Ratios taken from 4.2 and 12.9; no new pair | Partly verified (no tool run; QA re-verifies) |
| Cause of BUG-15's 1 px residual (integer `offsetWidth`, `Math.round` on the offset) | Read in `src/scene/controllers/labelLayout.ts`; not run | Partly verified |
| Finale dock per viewport, and that today's code picks the dock from obstacles (`chooseCaptionDock` with `tall`) | Read in `src/ui/overlays/chooseCaptionDock.ts`, `src/lib/layout.ts`; not run | Partly verified |
| How any of it looks, feels or reads on a screen, a phone, a screen reader or with a keyboard | Nothing rendered | **Not verified** |

### What QA should check on screen (Not verified)
- The message: focus lands on the heading, VoiceOver and TalkBack read the heading and both paragraphs within 1 s, Tab order, Escape, no horizontal scroll at 320 px and 200%, the layer scrolls rather than clips, reduced motion shows no animation.
- The waiting row looks calm (not like a failure) and stays within 300 px tall at 360 px.
- Finale dock at every viewport in 13.7, 30 repeats at 1280 by 720 under load, a rotation while the card is open.
- Stacked labels at 360 by 640, 390 by 844 and 1280 by 720 with two 24-character names; head cover from `headBoxes()`.
- HUD pills at 320 by 568 and 200% text; also 480 to 600 px, and the 360 px Reset view with 20 pictures.

### Decisions
All in 13.14. The main ones: the message is a modal `alertdialog` with exactly two controls and no close icon; Publish with a waiting photo opens it (C-10); the finale dock is top on phone portrait and right elsewhere and changes only when the layout kind changes (C-9); stacked labels widen and rise before the lower one drops; the HUD uses two rows below 20 rem of content width.

### Assumptions
- Preview uses the photos held on the device, so it works with waiting photos (frontend to confirm).
- `validateDraft`'s step-1 Next gate either cannot report `photos-space-full` or can use the same handler as Publish.
- A Try again from a Publish press does not publish by itself.
- The "waiting" row uses the existing `failed` status with `errorKind: 'space-full'` (architecture 8.2), so no new row state exists in the store.

### Not done
- No token, no `base.css` change: none was needed.
- Not designed: any space-full element for Visitors, the edit page or delete (FR-107 requires none); any display of space used (out of scope).
- The 480 to 600 px HUD band at 100% text, the 360 px Reset sum and the label strip floor under a two-row bar are recorded as open questions, not solved.

### Open questions
Full list with recommendations is in the spec, 13.13. Short form:
1. Should Try again from a Publish press then publish by itself? Recommend no (product-manager).
2. Does Preview work with waiting photos? Recommend yes (frontend-developer).
3. 360 px, Reset view, 20 pictures: HUD sum has no spare. Recommend QA measures first (qa-engineer, then product-manager).
4. The portrait label floor (68 px + strip) assumes a one-row bar. Recommend the measured strip edge (scene-developer).
5. 25% head cover may be out of reach for the tallest Visitor at 360 by 640 (scene-developer measures; tech lead accepts per FR-111's order).
6. HUD at 480 to 600 px, 100% text, has not been checked (qa-engineer).

### Conflicts with requirements and architecture (none blocking)
- **C-9, FR-108:** two sentences pull apart. Spec decision: the dock changes only when the layout kind changes. Product-manager aligns the second sentence. The architecture 8.2 wording already matches.
- **C-10:** resolved in the design (13.3); no requirement change.
- **US-75 proposed wording** differs in its last sentence (13.5). The criteria still pass. Product-manager may update the story's line.
- **US-76 AC-2 against spec 5.14 (initial focus on the safest control):** heading focus wins for this message; 5.14 edited.
- No contradiction with architecture v1.7 was found. Two asks are below.

### Requests for other agents
- [open] frontend-developer: the task list in 13.12 (`SpaceFullMessage`, waiting row, chip and Publish handler, `describeApiError` text, `finaleDockFor`, HUD two-row layout, copy unit test).
- [open] scene-developer: label solver changes in 13.8 and 13.12 (measured width, inward rounding, stack order, head-cover report); open question 4.
- [open] qa-engineer: the checks in 13.12 and the "what QA should check" list above.
- [open] architect: (a) `finaleDockFor` returns `'top' | 'right'` through `detectLayout`; (b) shared issue-list text "Photos are waiting for space" for `photos-space-full`; (c) the Next gate on step 1 and `photos-space-full`. No new store field or test-hook entry is requested.
- [open] product-manager: align FR-108's second sentence (C-9); optionally update US-75's proposed-wording line; answer open question 1.

### Requests received
- [done] from architect, 1 (the FR-106 message): 13.2, 13.5.
- [done] from architect, 2 (row wording for `space-full`): 13.3.
- [done] from architect, 3 (does Publish open the message): yes, `action: 'photo'`, 13.3.
- [done] from architect, 4 (`describeApiError` heading): "We're full for now"; one-string form "We're full for now. Please try again later." (13.11).
- [done] from architect, 5 (finale dock per A-23 viewport, rotation): 13.7 (C-9 decided there).
- [done] from architect, 6 (N-12 pills, N-13 labels): 13.9, 13.8.
- [done] from architect, C-9 and C-10: decided in 13.7 and 13.3; the product-manager aligns FR-108.

---

## Update v2.1.1: REV-4 wording fix (23/11/2026)

Iteration 4, phase 7. Removed "provisional" from the Q-33 (a) statements in `docs/design-spec.md` (change note v2.1 and 7.5); they now state the decision (approved at A2, 19/11/2026). Added a v2.1.1 change note and bumped the header version. No behaviour, copy or token changed; `tokens.css` untouched. Nothing committed. Check by search: "provisional" no longer appears next to Q-33 (**Verified**, Grep). Other "provisional" hits (outfit ids, lines about 1295 to 2226) are unrelated and unchanged.

## Update v2.1: 7-day notice, edit-page end date, not-found body, privacy sentence (19/11/2026)

Iteration 4, phase 2 Design. Spec is v2.1. No token added or changed; `tokens.css` untouched. Nothing committed. Visual judgements are **Not verified** (no render).

### Files changed
- `docs/design-spec.md`: header and change note; new 5.18; 2.1, 2.3, 7.5, 8.3, 10 (copy deck), 11, 12.5.5, 12.10.
- `docs/handoffs/ux-ui-designer.md`: this section.

### Exact copy
- Published notice: "Available for 7 days, until 25/11/2026 14:30." / "Deleting it with your edit link ends it sooner."
- Edit page notice: "Available for 7 days, until 25/11/2026 14:30." / "You can end it sooner by deleting it below."
- Fallback with no valid date: "Available for 7 days." plus line 2.
- Not-found heading unchanged "We can't find that museum". Body: "The link might have a typo, or the museum may have been deleted. Museums are only kept for 7 days, so it may have ended. Check the link, or ask the person who sent it for a new link."
- Privacy, new paragraph under "How long we keep it": "Our free plan keeps no backups, and deleted or expired content is removed within 24 hours."
- The time zone is not named (local time; `dateTime` holds the instant).

### Frontend-developer change list
1. New `src/ui/components/AvailabilityNotice.tsx` (two uses): props `expiresAt: string | null | undefined`, `context: 'published' | 'edit'`. Markup per 5.18: info `Icon` (`aria-hidden`, `--icon-sm`, `--color-text-muted`) plus a text column; line 1 `--text-md` weight 500 `--color-text` with `<time dateTime={expiresAt}>{formatEndDateTime(expiresAt)}</time>`; line 2 `--text-sm` `--color-text-muted`. Not an `Alert`, no role, no live region. If `formatEndDateTime` returns null: "Available for {LIMITS.retentionDays} days." with no `<time>`. Days from `LIMITS.retentionDays`. CSS: flex, gap `--space-2`, `min-width: 0`, `overflow-wrap: anywhere`; add to `src/ui/styles` (frontend's CSS), tokens only.
2. `src/ui/builder/PublishedScreen.tsx`: render it in the Share link card directly after `LinkField` and before the "Open my museum" button, with `useBuilderStore((s) => s.publish.expiresAt)`, context `published`.
3. `src/ui/screens/EditScreen.tsx`: in the Share link section after `LinkField`, `data.expiresAt`, context `edit`. Only inside the existing `link && document` block; nothing for an unpublished draft.
4. `src/lib/format.ts`: `formatEndDateTime(iso)` as in architecture 8.1 (already requested by the architect).
5. `src/ui/screens/NotFoundScreen.tsx`: replace the body paragraph with the v2.1 text, number from `LIMITS.retentionDays` (import from `@contract`). Heading, title and action unchanged. Update any test or e2e that asserts the old body text (the heading assertions are unaffected).
6. `src/ui/screens/LegalScreen.tsx` (PrivacyScreen): add the sentence as its own `<p>` after the "How long we keep it" paragraph.
7. Unit tests: notice renders date, fallback, edit variant; not-found body; privacy sentence.

### QA checks
- Phone 360 px and 320 px at 200% text: notice fully visible, no horizontal scroll, nothing clipped (5.18). Contrast over paper only (14.7 and 6.0, calculated).
- `<time datetime>` equals the store's `publish.expiresAt`; text equals `DD/MM/YYYY HH:mm` in a fixed time zone.
- Notice sits under the Copy row on both screens and Copy remains the first control after the field.
- Not-found screen shows the same body for unknown, deleted and expired links.

### Found by search
- No "90 days" or long-lived wording in the spec. One conflict fixed: 7.5 said R2 would add an "expired" variant; removed (uniform screen stays, Q-33 (a)). `src/ui` also has no hard-coded 90 (architect verified; I did not re-search `src/` beyond the four screens read).

### Open questions
- Drafts on the edit page: `expiresAt` may also exist for an unpublished draft (7 days from creation). I show no notice for drafts (FR-105 is about a published museum). Recommend leaving it, and backlog "draft end date" if wanted (product-manager).
- Edit-page wording differs from the published screen ("by deleting it below") because the delete section is on the same page. Recommend keeping both (tech lead).
- Q-33 (a) and Q-35 (a) remain provisional until the user decides at design approval. If Q-33 (b) is chosen, 7.5 needs a distinct expired screen and an API change.
- Requirements FR-105 says the time is shown "in the Creator's local time zone"; I read that as local time without a zone name. Product-manager to confirm.

### Requests for other agents
- [open] frontend-developer: the list above.
- [open] qa-engineer: the checks above.

---

## Update v2.0.3: BUG-18 edge tokens, acceptance method, outline review (11/11/2026)

### Summary
Spec is now v2.0.3 with a change note. Two token values changed to match the shader, 12.8.6 now accepts edge contrast at pixel ratio 1.5, and the outline and linen-wall review is below. Nothing committed; no test run (no shell).

### Files changed
- `src/styles/tokens.css`: `--look-rim-max` 0.6 to **0.85**; `--look-contour-max` 0.95 to **1** (written as `1`, parsed value 1); comment above them on the 0.7 rim and 0.25 contour colour scaling. No other token touched. The comment text contains no `--look-<name>:` pattern, so the drift-test parser cannot pick it up
- `docs/design-spec.md`: version and change note; 12.8.2 constants (0.85, 1.0) and an as-built note; 12.8.6 edge contrast now "pixel ratio 1.5, phone Low tier", "supersampled" removed, pixel ratio 1.0 named as the stretch case, governor floor unchanged, pin the ratio and discard the first case
- `docs/handoffs/ux-ui-designer.md`: this section

### Exact tokens for `look.ts` (drift test)
- `--look-rim-max: 0.85`
- `--look-contour-max: 1`
- Unchanged: `--look-rim-px` 0.6, `--look-contour-px` 1.5, `--look-contour` #2a1620, `--look-rim` #ffe3bd. The 0.7 and 0.25 colour scalings and the 1.2 and 2 band widths are shader constants, not tokens, so `look.ts` needs no entry for them

### Review: darker, wider outline against 12.8 "ink-aubergine"
- **Fits the direction, with one honest caveat.** The contour colour is #2a1620 scaled by 0.25, about #0a0508 at full strength, so on screen it reads as a near-black ink. At a 3 px width the aubergine hue is no longer visible; what the user sees is a deep warm-black line. That suits the catalogue-ink look and the warm cream rim (now 0.7) still carries the warmth. I would keep `--look-contour` as the hue identity and not change it
- **Risk to check by eye, not measure:** a 3 px dark outline on a 360 px wide phone can read as a sticker or cartoon outline against pale linen, more than the earlier fine line. Check at 360 by 640 follow camera and in the builder preview. If it looks heavy, first reduce `EDGE_W2` toward 1.6, before touching the colour. Hair keeps its own tuning (3 px) so it is unchanged
- No design change needed now

### Option for the user: darker lit linen (not done)
- **My view: darkening the wall would probably not help the torso, and lightening it slightly would.** The torso fails on linen at 2.64 because the contour pixel cannot drop below about 0.027 luminance (the rim tail bleeds in) while lit linen is about 0.16. Contrast is (lighter + 0.05) over (darker + 0.05), so the linen has to be lighter to gain: to reach 3:1 it needs a lit luminance of about 0.19 to 0.20, roughly 20 to 25% lighter at character height. Making the wall darker moves it toward the contour's own luminance and lowers the ratio, until it is dark enough (lit luminance under about 0.06, a very different room) for the rim band to take over. Mid-tone is the worst backdrop for this dark-over-light edge, and lit linen is close to the worst point
- **A lighter-wall change is cheaper and keeps the mood:** lift the picture-light wash or the wall's lit value near the characters by about a fifth, not a darker palette. Costs: less separation between cream mounts and the wall (check frames), and it works against the warm, low-light gallery mood in 1.4 if overdone. Same arithmetic should help head and hair on linen
- **Darkening instead** (a dusk-tone wall) would change the whole room and the 1.4 mood, and risk the ceiling, frame and caption contrasts already recorded. I do not recommend it
- Caveat: the 0.16 and 2.64 figures are the technical artist's measurements; my threshold is arithmetic from them. The technical artist should test a lit linen about 20 to 25% lighter at pixel ratio 1.5 before the user decides. Decision is the user's; I changed no wall token

### Conflicts with requirements
- FR-89 text in `requirements.md` may still say "supersampled" or a different method; if so it needs the pixel-ratio 1.5 wording (product-manager). I did not edit requirements

### Open questions
- User: after the technical artist's lighter-linen test, accept torso 2.6 to 2.8 on linen, lighten the lit linen, or pay for antialiasing on phones (tech lead)

### Requests for other agents
- technical-artist: set `src/scene/materials/look.ts` to `rim-max` 0.85 and `contour-max` 1 so the drift test passes; try a lit linen about 20 to 25% lighter at ratio 1.5 and report torso, head and hair ratios
- qa-engineer: use pixel ratio 1.5 (pinned or recorded) as the FR-89 pass bar, 1.0 as stretch, discard the first case
- product-manager: check FR-89 wording for "supersampled"

---

## Update v2.0.2: QA round 6 fix round 1 recorded as built (10/11/2026)

### Summary
Spec is now v2.0.2 with a change note. Docs only; no tokens changed; nothing committed.

### Files changed
- `docs/design-spec.md`: header and v2.0.2 change note; 3.5 finale exception line; 12.5.3 Escape row in the More options table and the "preview un-sticks when tall" paragraph; 12.6.5 as-built finale card (grows to 90% of the screen, grows up or down by dock, stacks under 22 rem, 48 px and 8 px gap, trade-off) with the v2.0.1 one-row decision marked superseded; 12.6.8 as-built name label notes (36vw, 4 px drop, residual gone, builder full row width)
- `docs/handoffs/ux-ui-designer.md`: this section

### Conflicts with design intent (recorded, not resolved)
- Finale: the grown card can cover the Visitor or the scene, which breaks the 3.5 principle that cards avoid both. I accepted it for the finale only, because clipped footers were worse; 3.5 now says so. Worth a look in QA at 320x568 and 200% text to confirm the card does not hide the Visitor in a way that confuses.
- Finale: the one-row-in-the-strip decision of 02/11 is replaced, as asked. Stacking now depends on card width (22 rem), not viewport width (480 px).
- Name labels: the old rule 2 claim "this always resolves" is now "stack as a fallback". The 4 px drop may place the lower label slightly over the Guide's head or body; the old accepted overlap with the head applies.
- BUG-16 needed no design change (layout fix only), so it is mentioned in the change note only.

### Open questions
- None.

### Requests for other agents
- qa-engineer: remove the BUG-13, 14, 15, 16, 17 `test.fail` markers once they pass; re-record `finale.png`
- frontend-developer: none

---

## Update v2.0.1: spec matched to the CR-4 build (02/11/2026)

### Summary
Spec is now v2.0.1. The font fallback is in the token, the ceiling build is recorded in 6.3, the ceiling strip position is stated in 12.8.3, and the four tech-lead decisions on the frontend's deviations are in section 12. No design change; nothing committed. I could not run `npx vitest run src/scene/materials` (this session has no shell); I checked by reading instead (below), so please run it once.

### Files changed
- `src/styles/tokens.css`: `--font-display` is now `'Fraunces Variable', 'Fraunces', 'Fraunces Fallback', 'Iowan Old Style', 'Palatino Linotype', Palatino, Georgia, serif`; comment updated. No other token touched
- `docs/design-spec.md`: version 2.0.1 and change note; 6.3 "As built" note (5.2 m height cap, 2.85 / 2.65 m hysteresis, one down-facing quad); 12.3 as-built font line; 12.4.1, 12.4.2, 12.4.4, 12.5.3, 12.5.4, 12.6.5 decision notes; 12.8.3 strip position
- `docs/handoffs/ux-ui-designer.md`: this section

### Token drift test check (by reading, not run)
- `src/scene/materials/palette.test.ts` parses only `--scene-<name>: #hex;`; `look.test.ts` parses only `--look-<name>: value;`. No test reads `--font-*`, and my comment adds no `--scene-` or `--look-` text, so both are unaffected. `--scene-*` and `--look-*` values are unchanged.
- The frontend can delete the `:root { --font-display }` block at the end of `src/ui/styles/fonts.css` (keep the two `Fraunces Fallback` `@font-face` rules there). The family name is harmless if that file is not loaded, because an undeclared family is skipped.

### Ceiling (FR-95)
- Spec matches the build: opacity formula, 0.02 hide threshold, reduced-motion 2.85 m off and 2.65 m on (= H - 0.35 and H - 0.55 with H = 3.2). The one thing the build adds is the 2 m-above-ceiling height cap (5.2 m), which the spec did not have; I recorded it as an accepted design decision.
- Consequence for QA: at pitch 55 degrees the cap shortens a 6 m boom to about 5.25 m (pivot 0.9 m), so the 6.3 QA line now reads "the longest boom the cap allows". Pitch and the zoom setting are untouched.
- **Strip position: the spec never fixed it.** 12.8.3 said "a leading line along the route", which I meant as a line ahead of the Visitor leading to the next doorway. The first build put it at the room centre plus min(0.3 x depth, 2.4 m) toward +Z, the entrance side (route runs to -Z), behind her. I answered that I intended the exit side; the scene-developer then flipped the sign. As built, the strip is offset toward -Z (the exit): `cz - min(0.3 x depth, 2.4 m)`, so it sits ahead of the Visitor, clear of the 0.4 m rose at the centre, and leads to the next doorway. 12.8.3 states this as built.

### Decisions on the four deviations (all agreed, none disputed)
- One Preview visible at a time (on step 4 from 640 px beside Publish): agreed. It fixes a real duplicate and keeps one control per view. 12.4.1, 12.4.4 and 12.5.4 now say so.
- Turn buttons top-right: agreed; the labels are at the bottom edge of the preview. 12.5.3 updated.
- Finale footer on one row in the 136 px strip: agreed; stacked 56 + 48 px does not fit. 12.6.5 updated. Under 480 px this means two buttons on one row in about 336 px; each is 44 px or more tall with the 8 px gap, so FR-81 holds, but labels must not clip (QA to check at 320 px with large text).
- Step 3 purpose line after the restored-draft notice: agreed; the notice is the heading's next sibling by test. 12.4.2 updated. Small cost: after a reload the notice pushes the purpose line down by the notice's height; it is shown once and dismissible.

### Open questions
- None new.

### Requests for other agents
- frontend-developer: drop the `--font-display` override block from `src/ui/styles/fonts.css` (token now has the fallback). Keep the `@font-face` rules
- scene-developer: ceiling strip sign flip is done (now `cz - min(0.3 x depth, 2.4 m)`, toward the exit; 12.8.3 states the as-built exit side). Update the QA wording for the 5.25 m effective boom if you keep a note of it
- qa-engineer: run `npx vitest run src/scene/materials` once; check the finale footer at 320 px with large caption text, and the 6.3 criterion at the capped boom

---

## Update v2.0: CR-4 polish (02/11/2026)

## Summary
Design spec is now v2.0 with a "CR-4 polish" change note. All new rules are in a new section 12, which wins over sections 1 to 11 where they disagree; short pointers were added in 1.6, 3.1, 3.2, 4.1, 5.4, 5.16, 6.3, 9.2 and 9.4. The spec covers the landing page, every builder step (progress, still-to-do list, Required and Optional sections, compact photo rows, sticky preview), the visit HUD and overlays, mobile guard rails at 360x640, 390x844 and 844x390, art direction for the scene and the characters, the three user decisions (more choice, phones fine, ceiling fade) and the v0.5 decisions (twelve clothing styles, pattern tints, More options). Nothing was run, built or committed; only `tokens.css` and docs changed.

## Files changed
- `docs/design-spec.md`: v2.0 header and change note; contents; new section 12 (12.0 to 12.12); edits to 1.6, 3.1, 3.2, 4.1, 5.4, 5.16, 6.3 (ceiling fade), 9.2 (face shape, pattern, twelve styles), 9.4 (description words)
- `src/styles/tokens.css`: added tokens only (type, space, size, colour, gradients, shadows, `--z-sticky`, overlay motion tokens, `--avatar-skin-blush-deep`, the `--look-*` group). Value changes: `--text-xs` 13 to 14 px, `--scene-ceiling` `#3b2c33` to `#30232b`, `--scene-light-ground` `#7a5844` to `#6a4a3c`. Reduced-motion blocks zero the three new motion tokens. No name removed or renamed
- `docs/handoffs/ux-ui-designer.md`: this section

## Decisions
- Section 12 holds everything new, so the caption card rules (3.5), the presentation camera (6.12) and the avatar kit appendix stay intact and nothing needs rewriting
- No code outside `tokens.css` was touched; `base.css` needs no change (every new rule belongs in `src/ui/styles/`)
- Builder clarity: not-sticky phone stepper with short labels and a 3 px progress line in the sticky bar; a "Still to do" chip list from `validateDraft(..., 'publish')` shared with the Preview dialog (FR-85); sections tagged Required or Optional (FR-86); purpose lines (FR-87); photo row cut from about 390 px to 300 px
- Characters step: sticky preview (32 dvh), a **More options** button that shares the Reset row so the closed step is as tall as today (FR-102); Face shape, **More styles** (the six new styles) and Pattern sit inside it. Today's six style tiles stay visible and unchanged; the clothing style is one value shown in two radiogroups. Reason: no duplicate accessible names, no taller closed step, existing tests keep working
- Mobile: user says phones are fine, so only guard rails (text floors, 8 px gaps, safe areas, keyboard fallback) plus two small, droppable additions: Preview in the phone action bar and a bottom-right **Done** (caption) or **Carry on** (finale) button. No dock change
- Edge treatment (FR-89): a dual-band screen-space edge, a 0.6 px light rim outside a 1.5 px dark contour, so one treatment holds on light walls, oak, the claret runner and the dark finale room, with no per-room plumbing. Zero triangles. Paper arithmetic passes 3:1 everywhere; failures must still be measured and recorded
- Face shape is one head warp (5 shapes), pattern is a shader with a garment mask, the six new styles are built from existing rings. Only the two catchlights add triangles (40; limit 60 added, hard stop 5,950)
- Ceiling (FR-95): fade by camera height, `1 - smoothstep(ceilingHeight - 0.6, ceilingHeight - 0.1, cameraY)`, reduced motion a hard step with 0.2 m hysteresis; the pitch range is not clamped
- New clothing styles proposed: Sweater, Overalls, Coat, Tracksuit, Cardigan, Tunic (a skirt is the named alternative to the tunic)
- Scene token values: only `--scene-ceiling` and `--scene-light-ground` changed; new finish colours use `--look-*` so the strict scene drift test only needs those two edits

## Assumptions
- The default follow camera sits at least 0.6 m under the ceiling (the scene-developer checks `layout.wallHeight`; the spec has a fallback)
- `validateDraft(snapshot, 'publish')` already returns stable ids for photos, names and consent (read from `CreateScreen.tsx`); chip strings are targets, final text comes from the issue list
- Landing description stays as the two-sentence paragraph from the copy deck (FR-80 says one sentence)
- Face shape ids, pattern ids and the six style ids are provisional until the architect confirms the contract
- The caption card's 4 px figure in the 5.6 width sum was spec-only; the CSS already uses 8 px
- Contrast figures for new pairs were calculated by hand (no tool was available); QA must re-verify

## Open questions
- Product-manager: one-sentence landing description (FR-80), or keep the two sentences?
- Product-manager and user: keep today's six style tiles visible with the six new ones in More options (current design), or move all twelve into one pictogram grid in More options (needs test updates)?
- Product-manager and architect: final ids, and the schema must accept missing values and reject unknown ones (FR-100, FR-101)
- Technical-artist and QA: the whole-step height check for FR-102 is an estimate; the options-panel measure is the strict one
- Technical-artist: which edge-contrast combinations fail in a real render (doorway grazing angles, dark hair against the ceiling at low pitch, runner edge)? Record them per FR-89
- User: FR-88 time hints are not specified because there are no observed times

## Requests for other agents
- frontend-developer: the task list in 12.11 (landing, builder shell, steps, Characters step with More options, visit, caption card visual finish only, tests). Keep the selector-safety list. The Characters step needs the contract and schema first
- technical-artist: the list in 12.11. First update `src/scene/materials/palette.ts` for the two changed `--scene-*` values (the drift test fails until you do), add `look.ts` mirroring `--look-*` with its own drift test, then the edge, face, shape, pattern, six styles, animation, museum finish and measurement. Re-baseline the Neutral fingerprint test once (NFR-29)
- scene-developer: ceiling fade (6.3); label clamp and de-overlap, plus the solver's label width, which fixes N-10 (12.6.8); read face shape and pattern for every character; place the new decals and strips; keep the Guide in the fit set with long names
- architect: add the three optional fields and the six styles to the contract and schema (defaults on missing, reject unknown); no ADR needed unless the edge shader is judged a "post-processing technique" (it is not: it is a material patch)
- qa-engineer: derive checks from 12.3 to 12.8 and 6.3 (fold measurements, gaps and sizes, 200% text and 320 px, Still to do, three-Next path, closed Characters step height, ceiling fade and reduced-motion step, edge-contrast table, budgets, CLS, legacy museum load); update the visual baselines (they change by design)
- product-manager: see the open questions above
- devops-engineer: none

---

## Update v1.5: portrait labels below the caption strip (02/11/2026)

Design spec is now v1.5 (change note at the top of `docs/design-spec.md`). Documentation only, to match the scene-developer's BUG-10 fix. Nothing was run, built or committed.

- Files changed: `docs/design-spec.md` (version, v1.5 change note, new 5.5 row "Framed view, portrait: below the caption strip", one-line cross-references in 3.5 and 6.12.8); this note. No token changes.
- Decision: the rule is written as the scene built it. On portrait during a photo presentation a label never sits above 68 px plus the strip height (172, 180 or 192 px at caption scale 1, 1.25 or 1.5). It is applied last (after the sideways shift and collision rule), may overlap the Guide's head by a few pixels and never the picture. Label size and text are unchanged (FR-17).
- Assumption: "portrait" means the same portrait class as in 6.12.2, and the 68 px is the top bar plus its margin (3.5 says about 64 px for the top bar; the scene uses 68).
- Request, qa-engineer: add a check at 360x640, caption size 1.5, 24-character Guide name: label top at least 192 px and no overlap with the picture.
- Request, scene-developer: none; the spec matches the build.

---

## Update v1.4: readable fallback strip, fitted card, upgrade rule, card widths (30/10/2026)

Design spec is now v1.4 (change note at the top of `docs/design-spec.md`; edits in 3.5, 5.6, 6.12.2, 4.1, copy deck). Only the spec, `src/styles/tokens.css` and this note changed. Nothing was run, committed or pushed.

### Files changed (v1.4)
- `docs/design-spec.md`: v1.4 change note; 3.5 (three sizes, new order table, card widths, expected placement per viewport, selection, upgrade rule, acceptance criteria S1 to S7, U1 to U8, G1); 5.6 strip and fitted variants; 6.12.2 right bound R; 4.1 token row; copy deck rows
- `src/styles/tokens.css`: `--panel-peek-height` 4rem to 6.5rem; new `--panel-fit-min-height` (8rem), `--panel-strip-lines` (2), `--card-min-width` (16rem), `--card-width-landscape`, `--card-width-wide`
- `docs/handoffs/ux-ui-designer.md`: this section

### Decisions (v1.4)
- Strip: 104 px (112 at scale 1.25, 124 at 1.5): 44 px header row (28 px badge, name, one action, Close) plus two clamped caption lines, ellipsis, no fade. "Photo n of N" is dropped visually in the strip (kept as visually hidden text in the region name). I chose a taller strip with the caption under the header over replacing the label alone, because the 44 px Close target cannot shrink and the caption needs a full row
- Look closer leaves the strip header: **Read more** takes its place when the caption is cut off; if the caption fits in two lines, Look closer stays instead. Read more expands in place to the full card, where Look closer is back. Keyboard path to the viewer is therefore one step longer from a cut-off strip
- New **Fitted** size (full card cut to the clear height, at least 128 px) is tried before any strip. At 390x844 it should land at about 168 px; at 360x640 the strip (y 64 to 168) clears the picture (starts y 192)
- Upgrade: yes, with hysteresis. Better candidate clear 600 ms in a row at a 16 px margin (stay test stays 8 px), settled camera only, 1.5 s cool-down (3 s after a downgrade), two upgrades per presentation, never during interaction, same DOM element, never announced. One free re-choice at the first `framed` signal
- Card widths: **min 16 rem (256 px)**, not 18 rem. The container query for Look closer and a 5.5 rem title minimum are enough to stop the pill collapse; 288 px overran the 30% framing column. Landscape `clamp(16rem, 30vw, 22rem)` confirmed with the 16 rem floor. Wide changes from the 26 rem card to `clamp(18rem, 28vw, 26rem)` (358 px at 1280). Cause of the 1280 failure: the old card plus its 24 px edge started at x 840, left of the framing's 68% bound (870), so the Guide's rect always blocked the dock
- Framing right bound R = smaller of 68% and the card's left edge minus 8 px (6.12.2), so the framing and card agree at every width

### Assumptions (v1.4)
- Top bar plus margin is about 64 px in portrait and landscape; the expected numbers in 3.5 depend on it. The dock function measures the real `keepOut`
- The Guide badge at 28 px in the strip is acceptable (the full card keeps 32 px)
- `getBoundingClientRect` measurements in QA are enough to check S1; no pixel diff needed

### Open questions (v1.4)
- If QA finds the full header does not fit at 256 px, the developer may use 17 rem (272 px); the framing's R must use the same constant (frontend-developer to tell the scene-developer)

### Requests for other agents (v1.4)
- frontend-developer (`src/ui/overlays/chooseCaptionDock.ts`, `Hud.tsx`, `useCaptionDock`, `src/ui/styles/visit.css`):
  - Set `STRIP_HEIGHT` to 104 (`--panel-peek-height`, 6.5 rem), with 112 and 124 for caption scale 1.25 and 1.5; retire `TALL_STRIP_HEIGHT` (136) unless you still need it for another reason. Set `MIN_CARD_WIDTH` to 256 (16 rem)
  - Landscape width `clamp(16rem, 30vw, 22rem)` (`--card-width-landscape`) and wide width `clamp(18rem, 28vw, 26rem)` (`--card-width-wide`), replacing the 26 rem `PANEL_MAX_WIDTH` card; keep the 24 px wide edge margin
  - Add the **Fitted** size and the new candidate order in the 3.5 table; fitted height steps down by 8 px from the full height to the first blocker, valid at 128 px or more (`--panel-fit-min-height`)
  - Build the strip variant per 5.6: header row 44 px (28 px badge, name with ellipsis, Read more or Look closer, Close), two-line clamp with the caption at `calc(1rem * caption scale)`, no fade, line breaks collapsed in the strip only; detect truncation (scrollHeight against clientHeight, re-check on resize and font load); Read more and Show less with `aria-expanded` and `aria-controls`; name `{Guide}, photo n of N` as visually hidden text; title minimum 5.5 rem
  - Implement the upgrade rule in `useCaptionDock` (600 ms per-candidate clear timers on the 100 ms samples, 16 px hysteresis, settled-camera gate from the existing `presentation-camera` event, cool-downs, cap of two, interaction guard, free re-choice at the first `framed`); keep the same DOM element and move focus to Close if Read more disappears; no live-region update. Pure parts (timers, hysteresis, cap) belong in a unit-tested module like `captionGate.ts`
  - Unit tests: the S and U criteria that can be pure (S6 geometry at 390x844, S7 widths, U2 to U4 with a fake clock); new strings through the FR-76 scan
  - Expose the card's `getBoundingClientRect` data attributes or test ids for the first caption line and the placed size (`data-card-size="full|fitted|strip"`) for QA
- scene-developer:
  - Use the new right bound R in 6.12.2 for phone landscape and wide (`R = min(68%, (W - edgeMargin - cardWidth - 8) / W)`, card widths in 3.5; below 55% drop the Guide from the fit set). Share the card-width constants with the frontend (a mirrored constant with a comment pointing to 3.5 is fine)
  - Still wanted from the earlier note: a tighter Guide rectangle (body plus label), because that is what blocks the full dock at 1280
- qa-engineer: add acceptance checks S1 to S7, U1 to U8 and G1 from 3.5 (four viewports, three caption lengths, scales 1 and 1.5, 1 and 24 character Guide names); framed screenshots at 844x390, 390x844 and 1280x720 change by design
- product-manager, architect, technical-artist: nothing

---

## Update v1.3: presentation camera as built, CR-2 review (30/10/2026)

Design spec is now v1.3 (change note at the top of `docs/design-spec.md`). I edited only the spec, `src/styles/tokens.css` and this note. Nothing was run.

### Files changed (v1.3)
- `docs/design-spec.md`: v1.3 and change note; 3.4 sentence; 6.12 (trigger with stillness, targets table, scaling rule, priority, Guide corridor, timing table, veil, solver pitch 26 on phone landscape, QA hook fields, acceptance checks); 8.4 row
- `src/styles/tokens.css`: **`--ease-camera` changed** from `cubic-bezier(0.45, 0, 0.25, 1)` to `cubic-bezier(0.37, 0, 0.63, 1)`. No other token changed. **Route a scene check**: the scene mirrors this curve (`src/domain/camera/easing.ts`), and the framing, veil and out-move timings depend on it
- `docs/handoffs/ux-ui-designer.md`: this section

### Decisions (v1.3)
- Peak turning speed: changed the curve, not the duration. The sine curve peaks near 1.6 times the average, so 35 degrees in 800 ms peaks near 70 degrees per second (limit 80). Keeping 800 ms with the old curve would have needed about 1.15 s, which feels slow
- Move out: 600 ms up to 38 degrees, then degrees divided by 60 per second up to 1,000 ms; limit 100 degrees per second out (the Visitor is walking, so it stays quicker than in). Without this, a 60 degree return in 600 ms would peak near 155
- Targets: Visitor maximum raised to 34% portrait, 50% phone landscape, 48% wide; phone-landscape picture minimum lowered from 22% to 17% of the width. Reason: the tech-lead's rules (c) and (d) fix the scale in pixels per metre, so the maxima follow from the minima. A picture-wins rule with the old maxima could never pass. 17% on landscape keeps the Visitor near 47% of 390 px rather than 62%
- Acceptance: `pictureVisibleFraction` at least 0.99 on phone portrait and wide, at least 0.90 on phone landscape, picture never cropped anywhere. Phone landscape also gets a pitch-26 candidate before the least-overlap fallback. I chose a threshold over a different landscape layout because the right 30% column and 16% HUD band are fixed by 3.4 and 3.5
- Stillness (a): the move starts at the later of 150 ms after dwell and 0.25 s of stillness; movement before it starts delays it and does not cancel it; a Visitor who never stops gets no framing (follow camera, as in the fallback). The caption card's 1.5 s cap is unchanged and the card does not wait when `mode` is `follow`
- Veil (b): 200 ms in, cut, 200 ms out, scene-drawn in `--color-night` at `--z-fade`, no veil under reduced motion. The Replay veil in 6.9 is unchanged (full token each way)
- (c), (d), (e) written into 6.12.2 as the tech-lead decided

### Assumptions (v1.3)
- The reference Visitor height is 1.7 m for the height checks; the scene-developer should confirm the constant and the check normalises other heights
- The 0.90 landscape bar is a design call, not measured on screen. The developer measured a worst case of 0.72 before the pitch-26 candidate and the 17% minimum, so the new numbers may or may not reach 0.90 for every fixture
- The peak speeds assume the camera's yaw about the aim point. The sine curve's peak is about 1.57 times the average; I did not sample it in code

### Open questions (v1.3)
- If after the changes some fixture on phone landscape still falls under 0.90, is the user willing to accept a framed view that places the Guide partly off-screen (drop from the fit set already does this), or should the Guide's standing spot on landscape be chosen differently? (scene-developer to report the worst fixture, then user and tech-lead)
- Does a Visitor who never stops walking need any feedback? Spec says no (the card still appears at 1.5 s) (tech-lead)

### Requests for other agents (v1.3)
- scene-developer:
  - Re-read `--ease-camera` (new curve) into the mirrored easing and re-run the solver and timing tests
  - Move out: duration is 600 ms up to 38 degrees, then degrees divided by 60 per second, capped at 1,000 ms
  - Phone landscape: picture minimum 17% (was 22%); Visitor range 26 to 50%; add a pitch-26 candidate after the pitch-20 list, on phone landscape only; wide Visitor maximum 48%; portrait 34%
  - Confirm the stillness rule: move starts at the later of 150 ms after dwell and 0.25 s of stillness; movement before the move starts only delays it. Report the worst case against the 1.5 s card cap
  - Draw the veil as 200 ms in, cut, 200 ms out; none under reduced motion
  - Report the worst `pictureVisibleFraction` per viewport over the 20-picture fixture set after these changes, and the peak yaw speed for 35, 45 and 52 degree moves and for a 60 degree return
  - Camera check by eye in a real browser (not done by anyone yet); the Playwright baseline `presenting-photo-1.png` changes by design
- frontend-developer: no new work. The card still waits for `settled` or 1.5 s
- qa-engineer: test the 6.12.9 acceptance checks (a) to (h) as revised. Key numbers:
  - 0.99 at 360x640, 390x844 and 1280x720; 0.90 at 844x390; the picture rectangle fully inside the viewport everywhere
  - Visitor height (normalised to 1.7 m): 18 to 34%, 26 to 50%, 24 to 48%, or Guide dropped, or picture at its scaled minimum; picture never below its scaled minimum (table width x picture width over 1.6 x 0.82)
  - Move in 800 to 1,300 ms, move out 600 to 1,000 ms, peak yaw speed at most 80 in and 100 out (sample the snapshot yaw each frame); veil 400 ms total for a swing over 60 degrees; reduced motion is one cut with no veil
  - Move does not start until 0.25 s after the Visitor stops; no framing while walking continuously; `mode` is `cut` for 300 ms after a cut
- technical-artist, architect, product-manager: nothing new

## Update v1.2: presentation camera and "Photos weren't kept" notice (30/10/2026)

Design spec is now v1.2 (change note at the top of `docs/design-spec.md`). Both items are the user's decisions of 30/10/2026. Nothing was built or run; no code, architecture or requirements files were touched.

### Files changed (v1.2)
- `docs/design-spec.md`: v1.2 and change note; new 6.12 (presentation camera, with 6.12.1 to 6.12.9); new 5.17 (restored-draft notice); amended 2.1, 3.4, 3.5, 5.5 (framed-view label rule), 6.3, 6.7, 8.3, 8.4, 4.1, copy deck and coverage table
- `src/styles/tokens.css`: new `--duration-presentation-camera-in` (800 ms), `--duration-presentation-camera-out` (600 ms), `--ease-camera`; both durations are 0 ms under both reduced-motion paths
- `docs/handoffs/ux-ui-designer.md`: this section

### Decisions (v1.2)
- Camera: three-quarter side view, yaw offset 35 degrees (then 45, then 52 as fallbacks), pitch 8 to 20 degrees, FOV and view offset unchanged. The boom is solved per presentation so the whole picture plus both characters fit a per-viewport safe rectangle (portrait x 5-95%, y 30-74%; landscape x 5-68%, y 16-82%; wide x 4-68%, y 10-84%). The safe rectangles leave the caption dock and joystick zone clear
- Priority when it does not fit: picture first, Visitor second, Guide third (drop the Guide from the fit set before shrinking the Visitor below 18% / 26% / 24% of the viewport height)
- Timing: 150 ms delay, 800 ms in (up to 1,300 ms for a long swing), 600 ms out, `--ease-camera` (no overshoot). Swings over 60 degrees use the existing 400 ms fade-through veil in; on return the camera does not swing back but adopts the framing's yaw, so there is never a fast whirl while walking
- Movement releases the camera (eases back) but the card and Guide stay; the same presentation is never framed twice (no tug of war). Look-around or zoom takes over instantly, with no return
- Walls: outer walls hard (a candidate fails rather than shortening the boom, which would crop the picture); a partition between the camera and the picture fails the candidate (the picture is never seen through a faded wall); partitions between the camera and a character may fade as ADR 0014. If every candidate fails, the camera stays on the follow camera (v1.1 behaviour)
- Reduced motion: a hard cut in as the Guide's fade-in starts and a cut out on release. I chose a cut over a short fade because a dip through night would be a flash
- Labels stay on, same size, and slide sideways (never hidden) if one still touches the picture
- Notice: information style (info tint, circled "i", no alert role), shown only when a draft was restored with no photos and the stored draft holds something worth restoring; below the step heading on whichever step reopens; Dismiss (this load only); gone when a photo row is created, on dismiss, or on publish or a new draft; never re-announced; removal silent
- Extra, not asked for: an R2 Settings switch "Move the camera to show each picture" (on by default), because this reverses a "camera never moves" promise some Visitors may rely on

### Assumptions (v1.2)
- The Guide's destination spot is known at dwell completion (it is computed before the Guide walks), so the framing can be solved without waiting for arrival
- The scene knows the wall list, each partition's openings, the picture's frame corners and the ceiling height, and can project points through the real camera including `setViewOffset`
- Gallery pictures are on the side walls and a presentation happens inside a room, so most candidates have the camera in the same room; the rare "all candidates blocked" case falls back to the follow camera
- The frontend can tell, at restore time, that a draft was restored and that it holds content (a name, text, a non-default character choice, or step > 1)
- The 6.12.2 numbers are starting acceptance ranges; tune by eye on a real phone, keeping the 6.12.9 calm rules

### Open questions (v1.2)
- Should the R2 camera switch exist, or is the move mandatory? It costs one row in Settings (user, product-manager)
- Does requirement FR-62 ("camera never auto-moves", if worded that strongly) need a note for the new exception? I amended only the design spec (product-manager)
- On a stored draft that equals the defaults, I show no notice, because nothing was lost. Confirm this is wanted (product-manager)
- If the framing falls back to the follow camera in a tight spot, the N-2 view returns. Is that acceptable for the rare case? (user)

### Requests for other agents (v1.2)
- scene-developer:
  - Implement 6.12: a pure solver in `src/domain/camera/` (inputs and tests listed in 6.12.4, same unit-test style as `composition.ts`) and a presentation-camera state machine with modes `follow`, `entering`, `framed`, `returning`, `cut`
  - Keep FOV and `setViewOffset` unchanged; solve the boom through the real projection; apply the outer wall, partition, doorway and ceiling rules in 6.12.5; keep the 6.12.9 calm rules (no roll, no overshoot, peak turn about 80 degrees per second or less)
  - Timing from 6.12.3 with `--ease-camera`; mirror the constants (800, 600, 150 ms delay, 1,300 ms cap, 45 degrees per second, 60 degree veil threshold) with a comment pointing to 6.12; reduced motion is a one-frame cut as the Guide's fade-in starts
  - Input handling per the 6.12.7 table: movement releases and eases back and blocks re-framing for that presentation; look-around and zoom take over with no ease; resize re-solves
  - Publish projected rectangles for the picture, both characters and both labels, and tell the frontend when the camera has settled so the caption card can appear after the framing (card never later than 1.5 s after dwell completion)
  - Name labels in the framed view per 5.5: slide sideways if touching the picture, never hidden
  - Add `snapshot().presentationCamera = { mode, yawOffsetDeg, pictureVisibleFraction }` for QA
  - Update the code comments in `composition.ts` or the camera rig that say the camera never moves for a presentation
- frontend-developer:
  - Build the 5.17 notice in the builder shell (`src/ui/builder/`): condition, placement below the step heading, copy, Add photos action on steps 2 to 4, Dismiss with focus to the step heading, removal rules, and the persistent polite `role="status"` region with the single delayed announcement; keep the dismissed and photo-added state in memory only
  - Make the caption card wait for the camera-settled signal (or 1.5 s) and re-measure `chooseCaptionDock` when the camera settles
  - Add the R2 camera switch to the Settings sheet when that sheet is built (copy in the copy deck)
  - Guard test: the new strings must pass the FR-76 pronoun scan (10.1)
- qa-engineer:
  - Add the 6.12.9 acceptance checks (four viewports, both walls, portrait, landscape and square pictures, reduced-motion cut, each input row, no re-frame after a movement release), and update the `presenting-photo-1.png` visual baseline, which will change by design (N-2 is resolved)
  - Add the notice tests: shown only after a reload with a non-default draft and no photos; not shown for a fresh draft or after removing photos; gone on adding a photo; Dismiss works and moves focus to the step heading; announced once; `US-29 decision: photos are not persisted` gains a line for the notice
  - Re-verify the notice contrast figures in 5.17 with a tool
- product-manager: see the open questions above; note FR-62 wording and the story text for the notice and the camera if you want them as acceptance criteria
- architect: ADR 0014 stays valid for the follow camera; consider a short ADR for the presentation camera (the pure solver, the `presentationCamera` snapshot field and the card-after-camera ordering)

---

## Update v1.1: CR-1 gender option (29/10/2026)

Design spec is now v1.1 (change note at the top of `docs/design-spec.md`). Nothing was built or run; no code, architecture or API files were touched.

### Files changed (v1.1)
- `docs/design-spec.md`: v1.1 and change note; 9.1 gender shape table and revised body types; 9.2 Gender labels, body type label review, facial hair for both; 9.3 defaults; 9.4 tab order and groups, live description; new 9.5 (control and preview change), 9.6 (art guidance), 9.7 (inclusive combinations); copy deck additions; new 10.1 FR-76 audit; 8.4, 6.11, 5.3, 4.1 and coverage table updated; 14 pronoun sentences reworded
- `src/styles/tokens.css`: new `--duration-gender-morph` (250 ms, 0 ms under both reduced-motion paths)
- `docs/handoffs/ux-ui-designer.md`: this section

### Decisions (v1.1)
- Gender is the first group of the **Body** tab, and the **Body** tab moves to first position and opens by default. Reason: gender sets the base shape, and the current default tab (Face) would bury it. Cost: it changes tab order that existing tests may rely on
- Text-tile radiogroup, label "Gender (optional)", order Woman, Man, Neutral, Neutral selected by default, no icons, one row of three tiles on every device
- Preview change is a 250 ms parametric morph of the active character only, instant under reduced motion; no rebuild, so the triangle and draw-call budget is unchanged
- Body type labels: `curvy` becomes "Wider hips" and `broad` becomes "Wider shoulders" (ids unchanged). "Curvy" and "Broad" read as gendered and clash with a Man or Woman choice
- Kept the legacy 1.04 chest depth on Wider hips so published Neutral museums look identical (FR-75). Chest shape from gender is a separate depth scale
- Gender differences are about 10% in shoulder-to-hip ratio, proportion only; no props, colours, lashes, lips or clothing tied to gender; every option stays available for every gender
- Preview description names Woman or Man only when chosen, never anywhere the Visitor sees (A-20); recommend announcing only the changed character's description

### Assumptions (v1.1)
- Stored ids `feminine`, `masculine`, `neutral` as suggested by the product-manager; the architect confirms
- Singular "their" and "your" are acceptable under FR-76
- The Reset button returns the character to the starting look including Neutral; choosing a gender never resets anything

### Open questions (v1.1)
- FR-76 and US-46 conflict slightly: the preview description must name the gender ("man", "woman") while FR-76 lists gendered nouns. I read the FR-76 list as she, her, he, him, girlfriend and boyfriend, and allowed "woman" and "man" only as the Creator's own Gender choice in the builder. Please confirm (product-manager)
- Is the Body-first tab order acceptable, or should Gender sit on the Face tab to keep tab order unchanged? (product-manager, frontend-developer)

### Requests for other agents (v1.1)
- frontend-developer (`src/ui/builder/CharactersStep.tsx`, `src/lib/avatars.ts`):
  - Add a `gender` group as a text-tile `RadioGroup` (label "Gender (optional)", helper text linked with `aria-describedby`, options Woman, Man, Neutral) as the first group of the Body tab; reorder `SECTIONS` to Body, Face, Hair, Outfit and start on `body`
  - Remove `guideOnly` from facial hair so both characters show it; default None
  - Change the display labels for `curvy` and `broad` to "Wider hips" and "Wider shoulders" (ids unchanged); use a two-column grid for body type tiles
  - Update `describeAvatar` to the 9.4 template (gender word only when not Neutral, facial hair when not None, build phrases from 9.2) and announce only the changed character's description
  - Use `repeat(auto-fit, minmax(5rem, 1fr))` for the gender row; no pictograms; focus order puts Gender first after the tabs
  - Load drafts and museums without a gender value as Neutral; add the FR-76 guard test from 10.1 (do not ban "woman" or "man")
  - Reword the pronoun code comments when passing by (optional)
- technical-artist (`src/scene/characters/kit/`, materials):
  - Add the gender parameters in 9.1 and build to 9.6 and 9.7; Neutral must be vertex-identical to today (snapshot test); no extra geometry
  - Run the combination checks in 9.7 (outfits, hair, facial hair, skin tones, both views) and the 120 px silhouette check; report any value tuned beyond 0.03
  - Apply the revised body type rules in 9.1 (bust removed everywhere except the legacy Wider hips value); unit-test the 12 gender and body type combinations against the shoulder and hip limits
  - Make facial hair attach to the jaw parameter; make outfit, hair and badge follow shoulder, waist, hip and chest parameters
- scene-developer:
  - Read `gender` for every character (builder preview, Visitor preview, visit); treat missing as Neutral
  - Tween shape parameters over 250 ms with `--ease-standard` (mirror the constant with a comment pointing to 9.5); retarget on rapid changes with no queue; set it to 0 ms when the effective reduced-motion setting is on; no per-frame cost when idle
  - Confirm name labels do not move when gender changes (height and head are constant)
  - Keep the skeleton silhouettes gender-free
- qa-engineer: add checks for the Body-first tab order, the Gender radiogroup keyboard path, default Neutral, label text, facial hair on the Visitor, the new body type labels, the helper text, reduced-motion instant change, and the FR-76 string scan; update tests that assume the Face tab opens first
- product-manager: see the open questions above and the story prose with "her" and "she" in US-7 and US-8 (not UI copy)
- architect: nothing needed beyond the schema work already in progress; ids in 9.2 are provisional

---

## Summary (v1.0, unchanged)
I wrote the design spec for Surprise Museum (`docs/design-spec.md`) and replaced the placeholder tokens and base styles. The direction is "A private view": a warm, intimate after-hours gallery (linen walls, oak, a claret runner, brass picture lights, a spotlit finale podium) with a catalogue-style 2D UI. The spec covers all Creator and Visitor flows, the HUD and controls for phone and desktop, camera behaviour, name labels, the caption card, the avatar kit and customiser, error states, and WCAG 2.2 AA behaviour. Every colour pair has a calculated contrast ratio recorded in the spec. Nothing was built or run; ratios were calculated by hand from the hex values, so QA should re-verify them with a tool.

## Files changed
- `docs/design-spec.md`: new, version 1.0 (visual direction, flows, layout, tokens, components, 3D interactions, loading and error states, accessibility, avatar kit, copy deck, requirement coverage)
- `src/styles/tokens.css`: replaced the placeholder with the full token set (paper and night colour families, focus, name labels, scene palette, avatar swatches, type, space, sizes, shape, layers, motion, reduced-motion handling). Scaffold names `--font-body`, `--radius-2`, `--touch-target`, `--color-accent`, `--color-surface`, `--color-text`, `--space-2` and `--space-4` still work
- `src/styles/base.css`: replaced the placeholder with resets, type defaults, the two-tone focus ring, `.visually-hidden`, `.skip-link`, `.scene-root`, `.ui-layer`, `.ui-hit`, `.ui-gesture`, `.surface-paper`, `.surface-night`, `.user-text`, forced-colours rules and a reduced-motion safety net
- `docs/handoffs/ux-ui-designer.md`: this note

## Decisions
- Two surface families (paper for 2D screens and cards, night glass for the HUD): one brand that stays legible over a moving scene. HUD text is 8.7:1 even over a pure white pixel
- Name labels are a solid near-black pill with a near-white hairline ring: the fill is the edge on light walls and the ring is the edge on dark walls, so the edge never drops below about 4:1 against any backdrop (the label text itself is 16.3:1)
- Display serif (Fraunces, self-hosted, OFL) for headings, captions and the closing note; the system font stack for everything else: personality where it matters, no extra download for UI text, and `font-src 'self'` is respected
- Caption card, not a world-anchored bubble: a docked paper card chosen by a pure placement function, `chooseCaptionDock`, that tests the projected picture and character rectangles (section 3.5). A world-anchored bubble cannot be kept clear of the picture and the Visitor when the camera is user-controlled
- Camera yaw is user-only; movement is camera-relative, so the camera never swings on its own. This makes "never auto-moves under reduced motion" simple and avoids motion sickness
- Composition is set by screen-space targets (the Visitor is about 24 to 32% of the screen height in portrait) rather than the architecture's starting 3.5 m boom and 2.2 m height, which would fill half the portrait screen and hide the picture
- A "Look closer" button on the caption card, and a small chip for pictures with no caption, give the full-screen viewer a keyboard path in the MVP without needing the Release 2 Pictures list (FR-61)
- Builder is one route with four steps held in history state (no new hash routes), so Back goes to the previous step and does not lose the in-memory draft
- The claret carpet runner, standing-spot floor pools and the visible podium light are wayfinding cues for an unaided first visit (G-4) that do not force a route
- Avatar hair is designed back-first because the Visitor sees her character from behind; the customiser has a "Back view" button
- Reduced-motion tokens work from the OS media query and from an `html[data-motion]` attribute, so the in-app setting and the OS setting both zero all durations

## Assumptions
- Welcome copy adds "Your guide today: {Guide name}" and the eyebrow "A private view". FR-24 requires only the title, "For {name}" and Start
- Closing message with no text shows "The end" and "Thanks for visiting, {name}."
- When every picture is viewed (R2), the "Where next?" button changes to "To the finale" and points at the podium
- The delete confirmation is one dialog with Cancel as the default focus (US-24's "second step"); I did not add a type-to-confirm field because it adds friction to a gift product
- Keep exploring is the primary button on the finale card and Replay is secondary
- Movement speed is 1.6 m/s at most; camera pitch is limited to 4 to 55 degrees; boom is 2.5 to 6 m on desktop; touch has no pinch-zoom because both fingers are used for the joystick and look-around
- Default avatars are given in section 9.3 and avoid assuming gender
- A "Report a problem" link and a Sales team line ("For pricing or contracts, please contact our Sales team") sit in the home footer; their destinations are not decided
- Title plaque and numbered plaques are drawn into canvas textures with the display font, so the scene needs no font download

## Open questions
- Accessibility risk: FR-36 (Pictures list) and FR-60 (2D slideshow) are Should (Release 2), but without them a user who cannot steer a joystick or use a keyboard, or who uses a screen reader, has no complete route through the museum. WCAG 2.5.7 (dragging movements) also expects a non-drag alternative to the joystick. Recommend promoting at least the arrow-button control alternative and the slideshow link to the MVP, or accepting a documented conformance gap (product-manager and user)
- Q-21 (finale podium triggers the closing message) remains the assumed default and the design follows it (user)
- Where should "Report a problem" (takedown contact, A-10) and the Sales team line link to? (product-manager and legal)
- The `heic-to` LGPL licence and the consent and privacy wording are still pending legal review; the spec uses the placeholder consent sentence in Appendix B (legal team)
- Should the Creator be able to choose "Show the note now?" behaviour at all, or is the podium trigger final? (affects only R2 FR-70) (user)

## Requests for other agents
- frontend-developer:
  - Self-host Fraunces (Latin subset, weights 400 and 600, `font-display: swap`, 60 kB or less), for example with `@fontsource-variable/fraunces`, and import it in `main.tsx`; the CSP already allows `'self'` fonts
  - Set `<html data-motion="reduce|full">` and `<html data-caption-size="large|xlarge">` from `settingsStore` (the system value is handled by the media query)
  - Build `chooseCaptionDock` as a pure, unit-tested function (section 3.5) and the overlays, joystick, canvas focus and live regions as specified in sections 5, 6 and 8
  - Keep builder steps in history state (no new hash routes), add a `beforeunload` prompt for an unpublished draft, move focus to each step heading, and use the `.ui-layer`, `.ui-hit` and `.ui-gesture` classes
  - Enforce text limits by Unicode code points (not `maxlength`)
  - Apply `.scene-root` to the Visit wrapper in place of the inline style
- scene-developer:
  - Pass `zIndexRange={[5, 0]}` to drei `Html` for name labels, set `pointerEvents: none`, and implement the label collision and wall-hiding rules (5.5)
  - Disable raycasting on characters so clicks reach the pictures behind them
  - Publish projected screen rectangles (picture, Visitor, Guide, including labels) to a transient object about every 100 ms while a presentation is active, for the placement function
  - Tune the camera to the composition targets in 3.4 using a constant `setViewOffset`; yaw and pitch change only from user input; no damping under reduced motion
  - Expose the dwell progress (0 to 1) for the standing-spot pool (Should), pause rendering while the full-screen viewer is open, implement the fade-through veil hook for Replay and jump, and the floor ring under the presenting Guide
  - Frame states: LQIP, loading glyph, failed glyph with tap-to-retry (7.4)
- technical-artist:
  - Mirror the `--scene-*` and `--avatar-*` tokens in `src/scene/materials/palette.ts` and `src/scene/characters/kit/`, with a comment pointing to the spec
  - Build the look in sections 1.4 and 1.5 (linen walls, oak floor, claret runner, walnut frames with cream mounts, brass picture lights, light-pool decals, finale podium, cone and lectern) within the budgets in architecture section 12
  - Build the avatar kit to Appendix A: proportions, back-first hair readability, the brass Guide badge and Visitor sticker, blush cheeks, and check all ten skin tones under the warm light
  - Author the home and not-found SVG illustrations (aria-hidden, 20 kB or less each)
- architect:
  - Consider `interactive-widget=resizes-content` on the viewport meta so the on-screen keyboard resizes the page in the builder
  - Confirm that the camera numbers in architecture 6.9 (boom 3.5 m, height 2.2 m) are starting values that the composition targets in design spec 3.4 may replace
- qa-engineer:
  - Re-verify every contrast ratio in design spec 4.2 with a tool
  - Add the caption placement check in 3.5 at 360x640, 390x844, 844x390 and 1280x720
  - Run the accessibility test plan at the end of section 8
- product-manager: please consider the accessibility priority question above, and decide the "Report a problem" and Sales team destinations
