# Feature: change subtext to Discover exceptional eye care and stylish eyewear designed around your every lifestyle.

**From build-plan:** feature 7
**Build attempt:** 1
**Status:** verified
**Branch:** `feature/change-subtext-to-discover-exceptional-eye-care-and-stylish-eyewear-designed-around-your-every-lifestyle`

## Goal

Replace the supporting line under the home page hero `<h1>` with the new brand message
"Discover exceptional eye care and stylish eyewear designed around your every lifestyle."
The only wording change from the current line is the word "every" inserted before "lifestyle".

## In scope

- Change the value of the existing `heroSubtext` constant in `src/lib/site.ts` to exactly `Discover exceptional eye care and stylish eyewear designed around your every lifestyle.` (trailing period included).
- Update the existing assertion in `tests/home.test.ts` to pin the new exact string.
- `src/app/page.tsx` already renders `{heroSubtext}` in `<p className="lead">` after the `<h1>`; it needs no edit.

## Out of scope

- The home `<h1>` / `site.tagline`, eyebrow, CTA, styling, layout, other pages, metadata (`site.description`).
- Renaming or restructuring `heroSubtext`.
- Editing archived specs under `blueprint/history/` (they record past decisions and legitimately quote older text).

## Build loop

Build one small step at a time. Follow `workflow.stepReview` in `blueprint/config.json`:
`feature` produces one review packet after all steps. `workflow.checkpointCommits` is
`disabled`. `/complete` makes the final feature commit.

## Build steps

- [x] **Step 1 - RED: update the test** - change the expected string in `tests/home.test.ts` to `Discover exceptional eye care and stylish eyewear designed around your every lifestyle.`. *Done when:* `npm test` fails only in the home hero subtext test, showing the old value (without "every") as actual.
- [x] **Step 2 - GREEN: update the constant** - set `heroSubtext` in `src/lib/site.ts` to the new exact string, changing only that line. *Done when:* `npm test` passes, and `grep -rn "around your lifestyle" src tests` finds nothing.
- [x] **Step 3 - Verify** - run `npm run verify` (requires `npm install` first). *Done when:* lint, typecheck, tests and build pass; if a preview is available (`npm run dev`), the home page shows the new line directly under the `<h1>` in the `lead` style, readable at desktop and mobile widths with no overflow.

## Files / areas

- `src/lib/site.ts` (change the `heroSubtext` value, line 12)
- `tests/home.test.ts` (update expected string, line 4)

Repository inspection found no other reference to the old line in `src/` or `tests/`. No snapshot or e2e tests exist.

## Data / contracts

- `heroSubtext: string` exported from `src/lib/site.ts`; name and type unchanged. Static, no persistence, no external API.

## Testing

- Node test runner (`npm test`, `node --experimental-strip-types --test tests/*.test.ts`).
- `tests/home.test.ts` asserts `heroSubtext` equals the exact required string: RED with the old value, GREEN after the constant change. The test title "home hero subtext reads exactly as approved" stays valid.
- No component or render test: the repository has no React test setup and the page file is unchanged. Visual check via the dev server only.
- `npm run verify` was NOT run while specing: `node_modules` is not installed in this worktree.

## Notes for the AI

- Next.js here has breaking changes: AGENTS.md requires reading the relevant guide in `node_modules/next/dist/docs/` before code changes. This change is a plain string constant and touches no Next.js API; check the guide once `node_modules` exists.
- Keep the string exact, with the trailing period and "every" before "lifestyle". Do not normalize.
- Other teams may edit `site.tagline` in the same file; keep the diff to the `heroSubtext` line to avoid merge conflicts.
- Build-plan: `blueprint/build-plan.md` does not list this feature. ID 7 is the next unused ID (highest build-plan ID is 6; archived IDs are 1, 3, 4, 5). Proposed line, to be added only after developer approval through Blueprint's flow: `- [ ] 7. **change subtext to Discover exceptional eye care and stylish eyewear designed around your every lifestyle.** - Set the home hero subtext to "Discover exceptional eye care and stylish eyewear designed around your every lifestyle."` This spec does not edit `blueprint/build-plan.md`.
- Planned archive path `blueprint/history/features/07-change-subtext-to-discover-exceptional-eye-care-and-stylish-eyewear-designed-around-your-every-lifestyle.md` does not exist; the branch is the current, pristine pre-created worktree branch.

## Acceptance criteria

1. `heroSubtext` equals exactly `Discover exceptional eye care and stylish eyewear designed around your every lifestyle.`
2. The home page shows that text directly under the `<h1>`; the previous sentence (without "every") appears nowhere in `src/` or `tests/`.
3. `npm run verify` passes.


<!-- blueprint:completion {"schemaVersion":2,"specBytes":4955,"specSha256":"93270120a13157cbceb65ad0bb1f9373e2935b0c90f42cc6760fba5f48772098","branch":"refs/heads/feature/change-subtext-to-discover-exceptional-eye-care-and-stylish-eyewear-designed-around-your-every-lifestyle","head":"95b1fd9d15cd06c4199786a644b5a619edd443aa","baseRef":"refs/heads/main","baseCommit":"8b1c9f44fa2804ed5793696bb4125ee273b6050b","sourceTree":"5da187ec07af87bdfb2e5d79767bb921287b7cff","landing":"pull-request","absentOptional":[]} -->

## Try it now

1. Run `npm run dev` and open the URL it prints (http://localhost:3000).
2. Confirm the line directly under the large heading on the home page reads exactly **Discover exceptional eye care and stylish eyewear designed around your every lifestyle.**
3. Open /services, /about, /contact and /locations and confirm they are unchanged.
