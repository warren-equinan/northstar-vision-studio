# Feature: change the subtext to Discover expert eye care and timeless eyewear that brings comfort, confidence, and style to every moment.

**From build-plan:** feature 10
**Build attempt:** 1
**Status:** verified
**Branch:** `feature/change-the-subtext-to-discover-expert-eye-care-and-timeless-eyewear-that-brings-comfort-confidence-and-style-to-every-moment`

## Goal

Replace the supporting line under the home page hero `<h1>` with the new brand message
"Discover expert eye care and timeless eyewear that brings comfort, confidence, and style to every moment."

## In scope

- Change the value of the existing `heroSubtext` constant in `src/lib/site.ts` (line 12) to exactly `Discover expert eye care and timeless eyewear that brings comfort, confidence, and style to every moment.` (commas and trailing period included).
- Update the existing assertion in `tests/home.test.ts` (line 4) to pin the new exact string.
- `src/app/page.tsx` already renders `{heroSubtext}` in `<p className="lead">` after the `<h1>`; it needs no edit.

## Out of scope

- The home `<h1>` / `site.tagline`, eyebrow, CTA, styling, layout, other pages, metadata (`site.description`).
- Renaming or restructuring `heroSubtext`.
- Editing archived specs under `blueprint/history/` (they record past decisions and legitimately quote older text).
- Editing `blueprint/build-plan.md` (registered by ESSPI on plan approval).

## Build loop

Build one small step at a time. Follow `workflow.stepReview` in `blueprint/config.json`:
`feature` produces one review packet after all steps. `workflow.checkpointCommits` is
`disabled`. `/complete` makes the final feature commit.

## Build steps

- [x] **Step 1 - RED: update the test** - change the expected string in `tests/home.test.ts` to `Discover expert eye care and timeless eyewear that brings comfort, confidence, and style to every moment.`. *Done when:* `npm test` fails only in the home hero subtext test, showing the old "exceptional ... every lifestyle" value as actual.
- [x] **Step 2 - GREEN: update the constant** - set `heroSubtext` in `src/lib/site.ts` to the new exact string, changing only that line. *Done when:* `npm test` passes, and `grep -rn "exceptional eye care" src tests` finds nothing.
- [x] **Step 3 - Verify** - run `npm run verify` (requires `npm install` first). *Done when:* lint, typecheck, tests and build pass; if a preview is available (`npm run dev`), the home page shows the new line directly under the `<h1>` in the `lead` style, readable at desktop and mobile widths with no overflow.

## Files / areas

- `src/lib/site.ts` (change the `heroSubtext` value, line 12)
- `tests/home.test.ts` (update expected string, line 4)

Repository inspection found the old line only in these two files plus the unchanged consumer `src/app/page.tsx:9`. No snapshot or e2e tests exist.

## Data / contracts

- `heroSubtext: string` exported from `src/lib/site.ts`; name and type unchanged. Static, no persistence, no external API.

## Testing

- Node test runner (`npm test`, `node --experimental-strip-types --test tests/*.test.ts`).
- `tests/home.test.ts` asserts `heroSubtext` equals the exact required string: RED with the old value, GREEN after the constant change. The test title "home hero subtext reads exactly as approved" stays valid.
- No component or render test: the repository has no React test setup and the page file is unchanged. Visual check via the dev server only.
- `npm run verify` was NOT run while specing: `node_modules` is not installed in this worktree.

## Notes for the AI

- Next.js here has breaking changes: AGENTS.md requires reading the relevant guide in `node_modules/next/dist/docs/` before code changes. This change is a plain string constant and touches no Next.js API; check the guide once `node_modules` exists.
- Keep the string exact: commas after "comfort" and "confidence" (with the serial comma before "and style"), trailing period, "brings" (not "bring"). Do not normalize.
- Other teams may edit `site.tagline` in the same file; keep the diff to the `heroSubtext` line to avoid merge conflicts.
- Build-plan: ID 10 is reserved for this team by ESSPI, which registers the line and commits it on plan approval. This spec does not edit `blueprint/build-plan.md`.
- Planned archive path `blueprint/history/features/10-change-the-subtext-to-discover-expert-eye-care-and-timeless-eyewear-that-brings-comfort-confidence-and-style-to-every-moment.md` does not exist; the branch is the current, pristine pre-created worktree branch.

## Acceptance criteria

1. `heroSubtext` equals exactly `Discover expert eye care and timeless eyewear that brings comfort, confidence, and style to every moment.`
2. The home page shows that text directly under the `<h1>`; the previous sentence ("exceptional eye care ... every lifestyle") appears nowhere in `src/` or `tests/`.
3. `npm run verify` passes.


<!-- blueprint:completion {"schemaVersion":2,"specBytes":4875,"specSha256":"d6c3d3c1554e45ebcd2173b40226c5bf43b2763be15cc7507a426ed9e4a8d436","branch":"refs/heads/feature/change-the-subtext-to-discover-expert-eye-care-and-timeless-eyewear-that-brings-comfort-confidence-and-style-to-every-moment","head":"84ef23a9a9cf6e9d58d7791957d3aad8594263cf","baseRef":"refs/heads/main","baseCommit":"ae0cdd27e5e904e28e8e62664a8568756f5df7cb","sourceTree":"628de4dc3a29b1ec41ddb173daf71c5cf2ef3860","landing":"pull-request","absentOptional":[]} -->

## Try it now

1. Run `npm run dev` and open the URL it prints (http://localhost:3000).
2. Confirm the line directly under the large heading on the home page reads exactly **Discover expert eye care and timeless eyewear that brings comfort, confidence, and style to every moment.**
3. Open /services, /about, /contact and /locations and confirm they are unchanged.
