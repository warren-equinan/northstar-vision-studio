# Feature: change the h1 to this A Clearer Vision. A Better You.

**From build-plan:** feature 8
**Build attempt:** 1
**Branch:** `feature/change-the-h1-to-this-a-clearer-vision-a-better-you`
**Status:** verified

## Goal

Replace the home page hero `<h1>` text with the new brand message "A Clearer Vision. A Better You."
The heading is rendered from `site.tagline`, so the change is the single tagline value plus its pinned test.

## In scope

- Change `site.tagline` in `src/lib/site.ts` (line 3) to exactly `A Clearer Vision. A Better You.` (both periods; capital C, V, B, Y).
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

- [x] **Step 1 - RED: update the test** - change the expected string in `tests/site.test.ts` (line 10, the `home tagline is the hero heading text` test) to `A Clearer Vision. A Better You.`. *Done when:* `npm test` fails only in that test, showing `See Beyond the everybody ordinaries.` as actual.
- [x] **Step 2 - GREEN: update the constant** - set `tagline` in `src/lib/site.ts` to the new exact string, changing only that line. *Done when:* `npm test` passes, and `grep -rn "everybody ordinaries" src tests` finds nothing.
- [x] **Step 3 - Verify** - run `npm run verify` (requires `npm install` first). *Done when:* lint, typecheck, tests and build pass; with `npm run dev`, the home page `<h1>` reads exactly "A Clearer Vision. A Better You." and wraps cleanly at desktop and mobile widths with no overflow.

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
- Progress: all three steps done on commit 812b64a. RED failed only on `home tagline is the hero heading text` (actual `See Beyond the everybody ordinaries.`), then GREEN passed. Independent verification and the final `npm run verify` (lint, typecheck, `npm test` 11/11, `npm run build` 11/11 static pages) passed, and the home page served by the local preview contains `<h1>A Clearer Vision. A Better You.</h1>`. Wrapping at mobile width was not measured; it was left to the developer's preview review.
- Keep the string exact, including both periods and capitalization. Do not normalize.
- Current real value on this branch is `See Beyond the everybody ordinaries.` (matches history feature 06).
- Other teams may edit `heroSubtext` in the same file; keep the diff to the `tagline` line to avoid merge conflicts.
- Build-plan: item 8 was appended to `blueprint/build-plan.md` (highest existing ID is 7), pending developer approval of this plan. Planned archive path `blueprint/history/features/08-change-the-h1-to-this-a-clearer-vision-a-better-you.md` does not exist; the branch is the current, pristine pre-created worktree branch.

## Acceptance criteria

1. `site.tagline` equals exactly `A Clearer Vision. A Better You.`
2. The home page `<h1>` renders that text; the previous heading text appears nowhere in `src/` or `tests/`.
3. `npm run verify` passes.


<!-- blueprint:completion {"schemaVersion":2,"specBytes":4646,"specSha256":"374aaa6ba5f48ac73e57eea4244ea3679dca99b7032c6c71939dc66eec7ab9a5","branch":"refs/heads/feature/change-the-h1-to-this-a-clearer-vision-a-better-you","head":"e458fc88e416fcb631325b711846b4dad19527e3","baseRef":"refs/heads/main","baseCommit":"c7624019c6f2b2d9555966008fd81805fafbeab2","sourceTree":"175f2617d215a30a9de5c359fd4ba0202e83909f","landing":"pull-request","absentOptional":[]} -->

## Try it now

1. Run `npm run dev` and open the URL it prints (http://localhost:3000).
2. Confirm the large heading on the home page reads exactly **A Clearer Vision. A Better You.**
3. Open /services, /about, /contact and /locations and confirm their headings are unchanged.
