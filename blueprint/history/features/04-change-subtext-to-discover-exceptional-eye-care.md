# Feature: change subtext to Discover exceptional eye care and stylish eyewear designed around your lifestyle.

**From build-plan:** feature 4
**Build attempt:** 1
**Status:** verified
**Branch:** `feature/change-subtext-to-discover-exceptional-eye-care-and-stylish-eyewear-designed-around-your-lifestyle`

## Goal

Replace the supporting line under the home page hero `<h1>` with the new brand message
"Discover exceptional eye care and stylish eyewear designed around your lifestyle."
The previous message ("Personalized eye care. Effortless eyewear. A better experience")
is superseded. The hero is the first thing visitors read.

## In scope

- Change the value of the existing `heroSubtext` constant in `src/lib/site.ts` to exactly `Discover exceptional eye care and stylish eyewear designed around your lifestyle.` (trailing period included, as given by the developer).
- Update the existing assertion in `tests/home.test.ts` to pin the new exact string.
- The page `src/app/page.tsx` already renders `{heroSubtext}` in `<p className="lead">` after the `<h1>`; it needs no edit.

## Out of scope

- The home `<h1>` / `site.tagline` (handled by a separate task on another branch).
- Subtext on other pages, styling, layout, eyebrow, CTA, metadata (`site.description`).
- Renaming or restructuring `heroSubtext`; editing archived specs under `blueprint/history/` (they record past decisions and legitimately mention the old text).

## Build loop

Build one small step at a time. Follow `workflow.stepReview` in
`blueprint/config.json`: `feature` produces one review packet after all steps.
`workflow.checkpointCommits` is `disabled`. `/complete` makes the final feature commit.

## Build steps

- [x] **Step 1 - RED: update the test** - change the expected string in `tests/home.test.ts` to `Discover exceptional eye care and stylish eyewear designed around your lifestyle.`. *Done when:* `npm test` fails only in the home subtext test, showing the old value as actual.
- [x] **Step 2 - GREEN: update the constant** - set `heroSubtext` in `src/lib/site.ts` to the new exact string. *Done when:* `npm test` passes, and `grep -rn "Effortless eyewear" src tests` finds nothing.
- [x] **Step 3 - Verify** - run `npm run verify` (requires `npm install` first). *Done when:* lint, typecheck, tests and build pass; if a preview is available (`npm run dev`), the home page shows the new line directly under the `<h1>` in the `lead` style, readable at desktop and mobile widths with no overflow.

## Files / areas

- `src/lib/site.ts` (change `heroSubtext` value)
- `tests/home.test.ts` (update expected string)

Repository search found no other reference to the old text outside `blueprint/history/features/03-change-subtext-after-h1.md` (archive, left unchanged). No snapshot or e2e tests exist.

## Data / contracts

- `heroSubtext: string` exported from `src/lib/site.ts`; unchanged name and type. Static, no persistence, no external API.

## Testing

- Node test runner (`npm test`, `node --experimental-strip-types --test tests/*.test.ts`).
- `tests/home.test.ts` asserts `heroSubtext` equals the exact required string (RED with the old value, GREEN after the constant change). Test title "reads exactly as approved" stays valid.
- No component or render test: the repository has no React test setup and the page file is unchanged. Visual check via the dev server only.
- `npm run verify` was NOT run while specing: `node_modules` is not installed in this worktree.

## Notes for the AI

- Next.js here has breaking changes: AGENTS.md requires reading the relevant guide in `node_modules/next/dist/docs/` before code changes. This change is a plain string constant and touches no Next.js API, but check the guide once `node_modules` exists.
- The string ends with a period; the previous one did not. Keep it exact, do not normalize.
- The h1 change runs in parallel on another branch and may edit `site.tagline` in the same file; keep the diff to the `heroSubtext` line to avoid conflicts.
- Build-plan: `blueprint/build-plan.md` does not list this feature. Proposed line, to be added only after developer approval: `- [ ] 4. **change subtext to Discover exceptional eye care and stylish eyewear designed around your lifestyle.** - replace the home hero lead text under the h1.` This spec assumes ID 4 (highest archived ID is 3) and does not edit `blueprint/build-plan.md`.

## Acceptance criteria

1. `heroSubtext` equals exactly `Discover exceptional eye care and stylish eyewear designed around your lifestyle.`
2. The home page shows that text directly under the `<h1>`; the old sentence appears nowhere in `src/` or `tests/`.
3. `npm run verify` passes.


<!-- blueprint:completion {"schemaVersion":2,"specBytes":4660,"specSha256":"8791f3c0f22dbdc62f8f7fbfc72b5059b9e9963c95c995e8585cb64c428819e7","branch":"refs/heads/feature/change-subtext-to-discover-exceptional-eye-care-and-stylish-eyewear-designed-around-your-lifestyle","head":"a1a20fb080093fca3f166e8d588cb7e6f5dc2b4f","baseRef":"refs/heads/main","baseCommit":"700c386ed4206a28311ff71214a115a8e3f4aaef","sourceTree":"d95008ce800e3ac2064701accf88f1307b0e35f5","landing":"pull-request","absentOptional":[]} -->

## Try it now

1. Run `npm run dev` and open `http://127.0.0.1:3000/`.
2. Under the headline, the line reads exactly: Discover exceptional eye care and stylish eyewear designed around your lifestyle.
3. The headline, eyebrow, "Explore our services" button and the other pages are unchanged.
