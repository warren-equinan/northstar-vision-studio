# Feature: change subtext after h1 to Personalized eye care. Effortless eyewear. A better experience

**From build-plan:** feature 3
**Build attempt:** 1
**Status:** verified
**Branch:** `feature/change-subtext-after-h1-to-personalized-eye-care-effortless-eyewear-a-better-experience`

## Goal

Replace the supporting line under the home page hero `<h1>` with the new brand message
"Personalized eye care. Effortless eyewear. A better experience". The home hero is the
only page where `<h1>` is followed by marketing subtext of this kind, and it is the
first thing visitors read.

## In scope

- Export the hero subtext as a named constant `heroSubtext` from `src/lib/site.ts`, with the exact value `Personalized eye care. Effortless eyewear. A better experience` (no trailing period, as given by the developer).
- Render that constant in the existing `<p className="lead">` directly after the home `<h1>` in `src/app/page.tsx`, replacing the old literal "Thoughtful eye care and everyday eyewear, with a more personal studio experience."
- A new unit test, `tests/home.test.ts`, that pins the exact subtext string.

## Out of scope

- The home `<h1>` / `site.tagline` (handled by a separate task on another branch).
- Subtext on other pages (`/about`, `/services`, `/locations`, `/contact`, `/services/[slug]`).
- Styling, layout, the eyebrow, the CTA button, metadata (`site.description`), and the build-plan placeholder examples.

## Build loop

Build one small step at a time. Follow `workflow.stepReview` in
`blueprint/config.json`: `feature` produces one review packet after all steps.
`workflow.checkpointCommits` is `disabled`. `/complete` makes the final feature commit.

## Build steps

- [x] **Step 1 - RED: failing test** - add `tests/home.test.ts` importing `heroSubtext` from `../src/lib/site.ts` and asserting `assert.equal(heroSubtext, 'Personalized eye care. Effortless eyewear. A better experience')`. *Done when:* `npm test` fails only because `heroSubtext` is not exported yet.
- [x] **Step 2 - GREEN: constant and page** - add `export const heroSubtext = '...'` to `src/lib/site.ts` (place it after the `site` object, not adjacent to the `tagline` line) and render `{heroSubtext}` in the `lead` paragraph in `src/app/page.tsx`. *Done when:* `npm test` passes and the home page shows the new line directly under the `<h1>`; the old sentence appears nowhere in `src/`.
- [x] **Step 3 - Verify** - run `npm run verify`. *Done when:* lint, typecheck, tests and build all pass; if a preview is available, the home page at desktop and mobile widths shows the new line in the same `lead` style without wrapping problems.

## Files / areas

- `src/lib/site.ts` (add `heroSubtext` export)
- `src/app/page.tsx` (import and render `heroSubtext`)
- `tests/home.test.ts` (new)

No other file references the old text (checked README, docs, tests, src).

## Data / contracts

- `heroSubtext: string` exported from `src/lib/site.ts`. Static, no persistence, no external API.

## Testing

- Node test runner (`npm test`, `node --experimental-strip-types --test tests/*.test.ts`).
- New test file `tests/home.test.ts` (a separate file avoids merge conflicts with the parallel h1 change that likely edits `tests/site.test.ts`).
- Test: `heroSubtext` equals the exact required string (RED before the export exists, GREEN after).
- No component or render test: the repository has no React test setup, and the page change is a one-line constant reference. Visual check via the dev server instead.
- `npm run verify` was NOT run while specing: `node_modules` is not installed in this worktree.

## Notes for the AI

- Keep the string exactly as given: no trailing period.
- Do not modify `site.tagline` or the `<h1>`; another task owns it.
- Keep the change minimal; do not add new abstractions beyond the single constant.
- Match the repository's compact code style.

## Open questions

- The build plan contains only placeholder examples, so this feature is not in it. Proposed new line, to be added only after developer approval: `- [ ] 3. **change subtext after h1 to Personalized eye care. Effortless eyewear. A better experience** - replace the home hero lead text under the h1.` This spec assumes ID 3 and does not edit `blueprint/build-plan.md`.


<!-- blueprint:completion {"schemaVersion":2,"specBytes":4252,"specSha256":"fffbc70cd734a5d61f46495e99a8d75e896287eb2c99c3ee2bca30e2092df091","branch":"refs/heads/feature/change-subtext-after-h1-to-personalized-eye-care-effortless-eyewear-a-better-experience","head":"23eadfa5fa0503710eb1cb3a8fb3f6e7dda51500","baseRef":"refs/heads/main","baseCommit":"47f51f6ebb920f5953a0b314189fa66726723db5","sourceTree":"2d1b464bc4b879bcd4f2399fe9bbeb5544493026","landing":"pull-request","absentOptional":[]} -->

## Try it now

1. Run `npm run dev` and open `http://127.0.0.1:3000/`.
2. Under the headline, the line reads exactly: Personalized eye care. Effortless eyewear. A better experience
3. The headline, eyebrow, "Explore our services" button and the other pages are unchanged.
