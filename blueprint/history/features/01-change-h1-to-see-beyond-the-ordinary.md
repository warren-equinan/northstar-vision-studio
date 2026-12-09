# Feature: change h1 to See Beyond the Ordinary.

**From build-plan:** feature 1
**Build attempt:** 1
**Status:** verified
**Branch:** feature/change-h1-to-see-beyond-the-ordinary

## Goal

The home page hero `<h1>` reads "See Beyond the Ordinary." instead of "See more of what matters."

## In scope

- Change `site.tagline` in `src/lib/site.ts` to `'See Beyond the Ordinary.'` (exact capitalization and trailing period). `src/app/page.tsx` renders it as `<h1>{site.tagline}</h1>`, and nothing else in src, tests, docs or README uses `tagline`.
- Add one focused test in `tests/site.test.ts` that pins the tagline.

## Out of scope

- The other page h1s (services, about, contact, locations, 404). "The h1" is read as the home page hero h1.
- The `lead` paragraph under the h1 (a separate branch changes the subtext).
- Layout, styling, metadata, `site.description`, and any CMS.

## Build loop

`workflow.stepReview` is `feature`: review the spec before building. `workflow.checkpointCommits` is `disabled`, so there are no per-step commits. `/complete` makes the final feature commit.

## Build steps

- [x] 1. RED: in `tests/site.test.ts`, add `test('home tagline is the hero heading text', () => assert.equal(site.tagline, 'See Beyond the Ordinary.'))`, matching the file's compact style. Run `npm test`.
  Done when: the new test fails on the old value 'See more of what matters.'.
- [x] 2. GREEN: set `tagline: 'See Beyond the Ordinary.'` in `src/lib/site.ts`.
  Done when: `npm test` passes, and `npm run verify` passes (lint, typecheck, test, build).

## Files / areas

- `src/lib/site.ts` (the `tagline` value)
- `tests/site.test.ts` (one new test)
- Read-only reference: `src/app/page.tsx` (renders the h1; unchanged)

## Data / contracts

- `site.tagline` is a `string` in an `as const` object. Its type becomes the literal `'See Beyond the Ordinary.'`. No other consumer exists.
- No routes, storage, or API contracts change.

## Testing

- Logic: the `node:test` assertion on `site.tagline` (`npm test`).
- Gate: `npm run verify`.
- Verify baseline observed while planning: `npm run build` failed because this worktree has no `node_modules`. Next.js could not resolve itself from the worktree path. This is an environment prerequisite, not a defect in the feature. Install dependencies in the worktree before the final Verify, which ESSPI's preview setup does. Lint, typecheck and test results were not captured separately.
- No browser tests command exists, and none was run. A visual check of the home page h1 is optional and manual.

## Notes for the AI

- Progress: both steps done. Independent verification passed on commit 216dc04 after `npm ci`: lint, typecheck, `npm test` (10/10) and `npm run build` (11/11 static pages) all exit 0, and the prerendered home page contains `<h1>See Beyond the Ordinary.</h1>`.

- Keep the trailing period and the capitals exactly as in the title: "See Beyond the Ordinary."
- Do not touch other pages' headings or the lead text.
- Read `node_modules/next/dist/docs/` before any Next.js code. Not expected to apply, because this is a string change.
- `blueprint/build-plan.md` held only placeholder examples. The approved plan replaced "Feature one" with this work item as feature 1.


<!-- blueprint:completion {"schemaVersion":2,"specBytes":3238,"specSha256":"38c4d95e6c40420fb98f59cb47615f71d2fd79a324b8170f58a02acb353c18ae","branch":"refs/heads/feature/change-h1-to-see-beyond-the-ordinary","head":"216dc04c2abba3b2bba11be37574049a0b9b662b","baseRef":"refs/heads/main","baseCommit":"47f51f6ebb920f5953a0b314189fa66726723db5","sourceTree":"07484b0bc3d0f0f5f7dadf840cf5cfa01abd323b","landing":"pull-request","absentOptional":[]} -->

## Try it now

1. Run `npm run dev` and open the URL it prints (http://localhost:3000).
2. Confirm the large heading on the home page reads exactly **See Beyond the Ordinary.**
3. Open /services, /about, /contact and /locations and confirm their headings are unchanged.
