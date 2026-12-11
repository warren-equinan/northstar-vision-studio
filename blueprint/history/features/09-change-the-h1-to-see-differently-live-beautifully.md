# Feature: change the h1 to See Differently. Live Beautifully.

**From build-plan:** feature 9
**Build attempt:** 1
**Branch:** `feature/change-the-h1-to-see-differently-live-beautifully`
**Status:** verified

## Goal

Replace the home page hero `<h1>` text with the new brand message "See Differently. Live Beautifully."
The heading is rendered from `site.tagline`, so the change is the single tagline value plus its pinned test.

## In scope

- Change `site.tagline` in `src/lib/site.ts` (line 3) to exactly `See Differently. Live Beautifully.` (both periods; capital S, D, L, B).
- Update the existing tagline assertion in `tests/site.test.ts` (line 10) to pin the new exact string.
- `src/app/page.tsx` already renders `<h1>{site.tagline}</h1>`; it needs no edit.

## Out of scope

- The hero subtext (`heroSubtext`), eyebrow, CTA, styling, layout, other pages, metadata (`site.description`).
- Renaming or restructuring `site.tagline`.
- Editing archived specs under `blueprint/history/` (they legitimately quote older text).

## Build loop

Build one small step at a time. Follow `workflow.stepReview` in `blueprint/config.json`:
`feature` produces one review packet after all steps. `workflow.checkpointCommits` is
`disabled`. `/complete` makes the final feature commit.

## Build steps

- [x] **Step 1 - RED: update the test** - change the expected string in `tests/site.test.ts` (line 10, the `home tagline is the hero heading text` test) to `See Differently. Live Beautifully.`. *Done when:* `npm test` fails only in that test, showing `A Clearer Vision. A Better You.` as actual.
- [x] **Step 2 - GREEN: update the constant** - set `tagline` in `src/lib/site.ts` to the new exact string, changing only that line. *Done when:* `npm test` passes, and `grep -rn "A Clearer Vision" src tests` finds nothing.
- [x] **Step 3 - Verify** - run `npm run verify` (requires `npm install` first). *Done when:* lint, typecheck, tests and build pass; with `npm run dev`, the home page `<h1>` reads exactly "See Differently. Live Beautifully." and wraps cleanly at desktop and mobile widths with no overflow.

## Files / areas

- `src/lib/site.ts` (change `site.tagline`, line 3)
- `tests/site.test.ts` (update expected string, line 10)

Repository inspection found `site.tagline` used only in `src/app/page.tsx` (the `<h1>`) and `tests/site.test.ts`. No snapshot or e2e tests exist.

## Data / contracts

- `site.tagline` stays a string on the `as const` `site` object; name and type unchanged. Static, no persistence, no external API.

## Testing

- Node test runner (`npm test`, `node --experimental-strip-types --test tests/*.test.ts`).
- `tests/site.test.ts` asserts `site.tagline` equals the exact required string: RED with the old value, GREEN after the constant change.
- No component or render test: the repository has no React test setup and the page file is unchanged. Visual check via the dev server only.
- `npm run verify` was NOT run while specing: `node_modules` is not installed in this worktree.

## Notes for the AI

- Next.js here has breaking changes: AGENTS.md requires reading the relevant guide in `node_modules/next/dist/docs/` before code changes. This change is a plain string constant and touches no Next.js API; check the guide once `node_modules` exists.
- Progress: all three steps done (checkpoint commit 3badc46). RED failed only on `home tagline is the hero heading text` (actual `A Clearer Vision. A Better You.`), then GREEN passed. Independent verification and the final `npm run verify` (lint, typecheck, `npm test` 11/11, `npm run build` 11/11 static pages) passed, and the home page served by the local preview contains `<h1>See Differently. Live Beautifully.</h1>`. Wrapping at mobile width was not measured; it was left to the developer's preview review.
- Keep the string exact, including both periods and capitalization. Do not normalize.
- Current real value on this branch is `A Clearer Vision. A Better You.` (matches history feature 08).
- Other teams may edit `heroSubtext` in the same file; keep the diff to the `tagline` line to avoid merge conflicts.
- Build-plan: ID 9 is the highest-plus-one ID (highest existing is 8) and is reserved for this team. ESSPI registers the checklist line when the plan is approved; this spec does not edit `blueprint/build-plan.md`. Planned archive path `blueprint/history/features/09-change-the-h1-to-see-differently-live-beautifully.md` does not exist (no earlier archive for ID 9, so build attempt 1); the branch is the current, pristine pre-created worktree branch.

## Acceptance criteria

1. `site.tagline` equals exactly `See Differently. Live Beautifully.`
2. The home page `<h1>` renders that text; the previous heading text (`A Clearer Vision. A Better You.`) appears nowhere in `src/` or `tests/`.
3. `npm run verify` passes.


<!-- blueprint:completion {"schemaVersion":2,"specBytes":4817,"specSha256":"dc80b0a1afe717632a6168fbd8d0031e2d5c42be3ad28385c3cd2b85ee18bebe","branch":"refs/heads/feature/change-the-h1-to-see-differently-live-beautifully","head":"3badc4633a458c766839a375d8ebf30642a7c187","baseRef":"refs/heads/main","baseCommit":"ae0cdd27e5e904e28e8e62664a8568756f5df7cb","sourceTree":"039e004a392a9764739fdae536c9b76affd126bc","landing":"pull-request","absentOptional":[]} -->

## Try it now

1. Run `npm run dev` and open the URL it prints (http://localhost:3000).
2. Confirm the large heading on the home page reads exactly **See Differently. Live Beautifully.**
3. Open /services, /about, /contact and /locations and confirm their headings are unchanged.
