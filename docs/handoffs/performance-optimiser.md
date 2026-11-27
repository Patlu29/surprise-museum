# Handoff: performance-optimiser

Iteration: 5 (purge health, space-full guard, finale dock, HUD pill rows, label fixes, test-hook gate). Phase: 4 Verify, performance step. Date 27/11/2026.

## Summary
Measured what iteration 5 changed against the committed build `fcb4b2a`. The combined 3D total (NFR-27) is 992.9 of 1,000 kB; the cause is that `NameLabel.tsx` now imports a constant from the label solver, so the whole solver and its camera maths landed in `scene-shared` (+4.9 kB) and in the builder download. Moving two constants into their own file brings it to 988.1 kB (uncommitted edit, listed below). Welcome JS is 98.1 of 120 kB gzip. The FR-111 label solver costs about 0.3 ms per second (1.2 ms at 4x CPU), with no layout thrash and no long task. The HUD container query and finale dock show no measurable effect. `space_usage()` is Not verified. Full figures and methods: `docs/performance.md` part I5.

## Files changed
- `docs/performance.md`: version 2.1, new part I5 at the top (parts A and B unchanged).
- `docs/handoffs/performance-optimiser.md`: this note.
- `src/scene/characters/labelWidth.ts` (new, scene-developer's folder, optimisation edit): `LABEL_MAX_WIDTH` and `LABEL_MAX_WIDTH_WIDE`, moved unchanged out of the solver module.
- `src/scene/controllers/labelLayout.ts` (scene-developer): the two constants removed; imports them from `../characters/labelWidth`. No logic change.
- `src/scene/characters/NameLabel.tsx` (scene-developer): imports `LABEL_MAX_WIDTH` from `./labelWidth` instead of `../controllers/labelLayout`.

Nothing committed, pushed or deployed. `dist/` and the 4173 preview were not touched (still listening). Scratch builds, servers (127.0.0.1:4331 and :4332, now stopped) and the throwaway Playwright spec and bench page are in the session scratchpad, not in the repository. The working tree also shows changes I did not make: `tests/e2e/visual.spec.ts`, `tests/e2e/finale-dock.spec.ts`, `tests/e2e/space-full.spec.ts`, `tests/e2e/support/space-full.ts` (QA's).

## Verification
| Check | Result | Label |
|---|---|---|
| `npm run lint`, `format:check`, `typecheck`, `test` (75 files, 1,131 tests) after the code edit | passed | Verified |
| Scratch production build with the edit, `check-bundle-size.mjs` | all within budget, 3D total 988.1 kB | Verified |
| Committed build 3D total, per-chunk diff against `1659eb8` and `990237c` | 992.9 kB; +4.94 kB in `scene-shared` | Verified |
| Welcome JS 98.1 kB gzip (budget 120); Home JS 90.0 kB gzip | met | Verified |
| Label solver cost in the real app (profiler, wrapper, CDP metrics, long-task observer) | 0.27 to 0.34 ms/s at 1x, 0.92 to 1.21 ms/s at 4x, no long task, no thrash | Partly verified (CPU cost real; software GL, loaded machine, 30% noise; widening path never reached) |
| HUD container query and finale dock | no measurable effect on style and layout cost | Partly verified (laptop viewport only) |
| Behaviour and appearance unchanged by the edit | two string constants moved, same values | Partly verified: unit tests pass; Playwright suite not run on this edit |
| `space_usage()` cost | live database not available | Not verified |
| Iteration 6 headroom (about 806 kB after removing R3F) | from the stated 182 kB figure | Not verified (estimate) |

## Decisions
- Edited scene-developer files for the bundle fix: the task allows a small behaviour-neutral change in `src/scene/`; the three edits are the whole change.
- Did not take DEBT-1 (slimmer preview materials, 8 to 12 kB): it changes what the builder preview draws, which needs the technical-artist and a visual check.
- Did not start the R3F removal (user decision 27/11/2026, iteration 6).
- The first attempt to edit by shell script was refused by the permission system; I redid it with the Edit tool and did not retry the shell route.

## Assumptions
- `extends-*` (a shared chunk named after a Babel helper) is not part of the NFR-27 figure, as in part A.
- Test-mode unminified builds are a fair proxy for solver cost (same logic, only names unminified); the numbers could be a little lower in a minified build.

## Not done
- Real device frame rate, load and memory for iteration 5: part B section 7 of `docs/performance.md`.
- Solver widening path (`tryWide`): no real input reaches it; not measured.
- `space_usage()`: steps in I5.5.

## Open questions
- None that block release. For the architect: 11.9 kB of headroom (after the fix) is thin until iteration 6; is the 1,000 kB limit to be restated once R3F is gone?

## Requests for other agents
- [open] scene-developer: review and commit the three-file import change above (or tell me to revert); QA to run the Playwright suite once on it.
- [open] technical-artist and scene-developer: DEBT-1 slimmer builder-preview materials, about 8 to 12 kB, to widen the headroom further.
- [open] backend-developer or devops-engineer: run the `explain (analyze, buffers)` and `reserve-photo` timing steps in I5.5 after deploy.
- [open] qa-engineer: real-device items in part B section 7 for iteration 5 (finale dock, HUD pills, label stacking on a phone).

## Requests received
- [done] from the Tech Lead (27/11/2026): measure iteration 5 bundle, label solver, space check and HUD effect; results in part I5.
