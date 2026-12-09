# Feature: change h1 to See Beyond the everybody ordinaries.

**From build-plan:** feature 6
**Build attempt:** 1
**Branch:** feature/change-h1-to-see-beyond-the-everybody-ordinaries

## Goal

The home page hero `<h1>` reads "See Beyond the everybody ordinaries." instead of "See Beyond the Ordinaries."

## In scope

- Change `site.tagline` in `src/lib/site.ts` to `'See Beyond the everybody ordinaries.'`. `src/app/page.tsx` renders it as `<h1>{site.tagline}</h1>`; the only other consumer is the assertion in `tests/site.test.ts` (line 10).
- Update the one existing test in `tests/site.test.ts` that pins the tagline so it asserts the new text.
- Add build-plan item 6 to `blueprint/build-plan.md` (appended after item 5; no renumbering).

## Out of scope

- Other page h1s (services, about, contact, locations, 404). "The h1" is read as the home page hero h1.
- `heroSubtext`, the eyebrow, the decorative art, `site.description`, metadata, layout, styling, any CMS.
- Edits to archived specs under `blueprint/history/` (immutable records).

## Build loop

`workflow.stepReview` is `feature`: review the spec before building. `workflow.checkpointCommits` is `disabled`, so there are no per-step commits. `/complete` makes the final feature commit.

## Build steps

- [x] 1. RED: in `tests/site.test.ts`, change the `home tagline is the hero heading text` assertion to expect `'See Beyond the everybody ordinaries.'`. Run `npm test`.
  Done when: that test fails against the current value 'See Beyond the Ordinaries.'.
- [ ] 2. GREEN: set `tagline: 'See Beyond the everybody ordinaries.'` in `src/lib/site.ts`.
  Done when: `npm test` passes and `npm run verify` (lint, typecheck, test, build) passes.

## Files / areas

- `src/lib/site.ts` (the `tagline` value)
- `tests/site.test.ts` (one assertion updated)
- Read-only: `src/app/page.tsx` (renders the h1; unchanged)
- `blueprint/build-plan.md` (new item 6)
- `blueprint/context/current-feature.md` (this spec)

## Data / contracts

- `site.tagline` is a `string` in an `as const` object; its literal type becomes `'See Beyond the everybody ordinaries.'`. No other consumer. No routes, storage, or API contracts change.

## Testing

- Logic: the `node:test` assertion on `site.tagline` (`npm test`), RED then GREEN.
- Gate: `npm run verify`.
- Verify was not run while planning (this worktree may lack `node_modules`; lint, typecheck and build need dependencies installed).
- No browser tests command exists; a visual check of the home h1 is optional and manual.

## Notes for the AI

- Exact string: "See Beyond the everybody ordinaries." with capital S and B, lowercase "the everybody ordinaries", and a trailing period. It is taken literally from the developer's request; do not "correct" the wording or capitalization.
- Do not touch other headings or the hero subtext.
- Read `node_modules/next/dist/docs/` before any Next.js code. Not expected to apply (string change).
- IDs 1, 3, 4, 5 are archived; 2 is a placeholder, so the new item takes 6.

## Open questions

- Confirm the wording "See Beyond the everybody ordinaries." (lowercase "everybody ordinaries", trailing period) is intended and not a typo. Assumed literal; reversible by changing two strings.
