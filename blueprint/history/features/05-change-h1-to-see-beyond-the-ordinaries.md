# Feature: change h1 to See Beyond the Ordinaries.

**From build-plan:** feature 5
**Build attempt:** 1
**Status:** verified
**Branch:** feature/change-h1-to-see-beyond-the-ordinaries

## Goal

The home page hero `<h1>` reads "See Beyond the Ordinaries." instead of "Life Looks Better in Focus."

## In scope

- Change `site.tagline` in `src/lib/site.ts` to `'See Beyond the Ordinaries.'`. `src/app/page.tsx` renders it as `<h1>{site.tagline}</h1>`; the only other consumer is the assertion in `tests/site.test.ts`.
- Update the one existing test in `tests/site.test.ts` that pins the tagline so it asserts the new text.
- Add build-plan item 5 (already appended to `blueprint/build-plan.md`; needs developer approval with the plan).

## Out of scope

- Other page h1s (services, about, contact, locations, 404). "The h1" is read as the home page hero h1.
- `heroSubtext`, the eyebrow, the decorative art, `site.description`, metadata, layout, styling, any CMS.
- Edits to archived specs under `blueprint/history/` (immutable records).

## Build loop

`workflow.stepReview` is `feature`: review the spec before building. `workflow.checkpointCommits` is `disabled`, so there are no per-step commits. `/complete` makes the final feature commit.

## Build steps

- [x] 1. RED: in `tests/site.test.ts`, change the `home tagline is the hero heading text` assertion to expect `'See Beyond the Ordinaries.'`. Run `npm test`.
  Done when: that test fails against the current value 'Life Looks Better in Focus.'.
- [x] 2. GREEN: set `tagline: 'See Beyond the Ordinaries.'` in `src/lib/site.ts`.
  Done when: `npm test` passes and `npm run verify` (lint, typecheck, test, build) passes.

## Files / areas

- `src/lib/site.ts` (the `tagline` value)
- `tests/site.test.ts` (one assertion updated)
- Read-only: `src/app/page.tsx` (renders the h1; unchanged)
- `blueprint/build-plan.md` (new item 5)

## Data / contracts

- `site.tagline` is a `string` in an `as const` object; its literal type becomes `'See Beyond the Ordinaries.'`. No other consumer. No routes, storage, or API contracts change.

## Testing

- Logic: the `node:test` assertion on `site.tagline` (`npm test`), RED then GREEN.
- Gate: `npm run verify`.
- This worktree has no `node_modules` yet, so lint, typecheck and build cannot run until dependencies are installed. Verify was not run while planning.
- No browser tests command exists; a visual check of the home h1 is optional and manual.

## Notes for the AI

- Progress: both steps done on commit 61dcb1f. RED failed on the old value, then GREEN passed. Independent verification and the final `npm run verify` (lint, typecheck, `npm test` 11/11, `npm run build` 11/11 static pages) passed, and the prerendered home page contains `<h1>See Beyond the Ordinaries.</h1>`.
- Exact string: "See Beyond the Ordinaries." with capital S, B, O, plural "Ordinaries", and a trailing period (same capitalization and period style as features 1 and 4). The plural differs from feature 1's "Ordinary"; it is taken literally from the requested title, not corrected.
- Do not touch other headings or the hero subtext.
- Read `node_modules/next/dist/docs/` before any Next.js code. Not expected to apply (string change).
- IDs 1, 3, 4 are archived (4 twice); 2 is a placeholder, so the new item takes 5.

## Open questions

- Confirm the final text is "See Beyond the Ordinaries." (plural, trailing period) and not "See Beyond the Ordinary." Assumed literal plural with period; reversible by changing two strings.


<!-- blueprint:completion {"schemaVersion":2,"specBytes":3506,"specSha256":"93ae4da5ecd398d3083054df79f035628f6ee2694f52016cc9f93a83679d4b1d","branch":"refs/heads/feature/change-h1-to-see-beyond-the-ordinaries","head":"61dcb1ffdfda6e54b597689f7934e4e4f3f8a69c","baseRef":"refs/heads/main","baseCommit":"5b8f3ba49be150eba2afa48e1ae32aaa81e846e0","sourceTree":"5d8d3fe236e1372109e5a2bcc1d3919d78d16762","landing":"pull-request","absentOptional":[]} -->

## Try it now

1. Run `npm run dev` and open the URL it prints (http://localhost:3000).
2. Confirm the large heading on the home page reads exactly **See Beyond the Ordinaries.**
3. Open /services, /about, /contact and /locations and confirm their headings are unchanged.
