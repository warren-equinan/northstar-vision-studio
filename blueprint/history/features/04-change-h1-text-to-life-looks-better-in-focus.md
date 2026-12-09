# Feature: change h1 text to Life Looks Better in Focus.

**From build-plan:** feature 4
**Build attempt:** 1
**Status:** verified
**Branch:** feature/change-h1-text-to-life-looks-better-in-focus

## Goal

The home page hero `<h1>` reads "Life Looks Better in Focus." instead of "See Beyond the Ordinary."

## In scope

- Change `site.tagline` in `src/lib/site.ts` to `'Life Looks Better in Focus.'` (exact capitalization and trailing period, matching the precedent of feature 1). `src/app/page.tsx` renders it as `<h1>{site.tagline}</h1>`; the only other consumer is the existing assertion in `tests/site.test.ts`.
- Update the one existing test in `tests/site.test.ts` that pins the tagline so it asserts the new text.

## Out of scope

- The other page h1s (services, about, contact, locations, 404). "The h1" is read as the home page hero h1.
- The `heroSubtext` paragraph under the h1, the eyebrow, the decorative "FOCUS ON YOU." art, `site.description`, metadata, layout, styling, and any CMS.
- Edits to archived specs under `blueprint/history/` (immutable records that still mention the old text).

## Build loop

`workflow.stepReview` is `feature`: review the spec before building. `workflow.checkpointCommits` is `disabled`, so there are no per-step commits. `/complete` makes the final feature commit.

## Build steps

- [x] 1. RED: in `tests/site.test.ts`, change the existing `home tagline is the hero heading text` assertion to expect `'Life Looks Better in Focus.'`. Run `npm test`.
  Done when: that test fails against the current value 'See Beyond the Ordinary.'.
- [x] 2. GREEN: set `tagline: 'Life Looks Better in Focus.'` in `src/lib/site.ts`.
  Done when: `npm test` passes and `npm run verify` passes (lint, typecheck, test, build).

## Files / areas

- `src/lib/site.ts` (the `tagline` value)
- `tests/site.test.ts` (one assertion updated)
- Read-only reference: `src/app/page.tsx` (renders the h1; unchanged)
- `blueprint/build-plan.md` (new item 4, added for this feature)

## Data / contracts

- `site.tagline` is a `string` in an `as const` object; its literal type becomes `'Life Looks Better in Focus.'`. No other consumer exists.
- No routes, storage, or API contracts change.

## Testing

- Logic: the `node:test` assertion on `site.tagline` (`npm test`), RED then GREEN as above.
- Gate: `npm run verify`.
- This worktree has no `node_modules` yet, so lint, typecheck and build cannot run until dependencies are installed (ESSPI's preview setup does this). Verify was not run while planning.
- No browser tests command exists. A visual check of the home h1 is optional and manual.

## Notes for the AI

- Progress: both steps done on commit 8a91e75. RED failed on the old value, then GREEN passed. After `npm ci`, `npm run verify` (lint, typecheck, `npm test` 11/11, `npm run build` 11/11 static pages) exits 0, and the prerendered home page contains `<h1>Life Looks Better in Focus.</h1>`.

- Keep the capitals and trailing period exactly: "Life Looks Better in Focus."
- Do not touch other pages' headings or the hero subtext.
- Read `node_modules/next/dist/docs/` before any Next.js code. Not expected to apply, because this is a string change.
- This feature was not in the build plan. Item 4 was appended (IDs 1 and 3 are already archived; 2 is still a placeholder) and needs developer approval with the plan.


<!-- blueprint:completion {"schemaVersion":2,"specBytes":3347,"specSha256":"4ce7d6b14d9398273901f0d5bd082b9081fe62743d7d03a84484ba9a78c2bbf9","branch":"refs/heads/feature/change-h1-text-to-life-looks-better-in-focus","head":"8a91e751a09948f7dd1c5a5296cc36690a716ae9","baseRef":"refs/heads/main","baseCommit":"700c386ed4206a28311ff71214a115a8e3f4aaef","sourceTree":"71227b7535942d7bfa916b937a80dc61a8f55b90","landing":"pull-request","absentOptional":[]} -->

## Try it now

1. Run `npm run dev` and open the URL it prints (http://localhost:3000).
2. Confirm the large heading on the home page reads exactly **Life Looks Better in Focus.**
3. Open /services, /about, /contact and /locations and confirm their headings are unchanged.
