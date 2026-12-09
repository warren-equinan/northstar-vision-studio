# Northstar Vision Studio

A fictional B2C optical website starter for testing ESSPI AI-Dev on a new repository. Inspired by the Clearview-style sandbox: a real starter codebase with mock data and a small, unfinished roadmap. All locations and enquiries are demonstrations; do not use real personal data.

## Stack

- Next.js 16 / React 19 / TypeScript / App Router
- CSS Modules and global CSS design tokens
- ESLint, native Node.js test runner, GitHub Actions
- No backend, database, external API, Storyblok, AI Blueprint or ESSPI project configuration

## Getting started

Use Node.js 22.13+ (Node 22 LTS recommended) and npm.

```bash
npm install
npm run dev
```

Visit http://localhost:3000. Run `npm run verify` to lint, type-check, test and build. `npm test` runs the pure unit tests without installing dependencies on Node 22.13+.

The ZIP does not include a lockfile because dependencies could not be downloaded in its creation environment. Generate `package-lock.json` with `npm install`, commit it, and optionally change CI from `npm install` to `npm ci` before creating the initial baseline. No network access is needed for the unit tests. The Next.js application needs npm dependencies before it can run.

## Existing routes

- `/` — home and featured services
- `/services` — all services
- `/services/[slug]` — dynamic service detail and metadata
- `/locations` — three fictional studios
- `/about` — purpose and audience
- `/contact` — client-side demo form and validation
- Custom 404

## Project conventions

See [architecture](docs/architecture.md). The [test backlog](docs/test-backlog.md) contains six intentionally unfinished tasks with acceptance criteria and dependencies.

## ESSPI AI-Dev setup test

1. Extract this folder. Run `npm install`, then `npm run verify`.
2. Create a **new empty private GitHub repository**, e.g. `northstar-vision-studio`. Do not initialize it with a README, license or gitignore if you use the commands below.
3. From the extracted project folder, initialize and publish the clean baseline:

```bash
git init -b main
git add .
git commit -m "Initial Northstar Vision Studio baseline"
git remote add origin https://github.com/YOUR-USERNAME/northstar-vision-studio.git
git push -u origin main
```

4. With the updated ESSPI plugin installed in Claude Code, open the project and run `/esspi-ai-dev:setup`. **Do not install Blueprint manually first.** This is an existing codebase on a fresh Git repository, so it should exercise the install-first and adopt paths, not the empty-project onboarding path.
5. Review the setup proposal and approve it using the plugin's instructions. Verify that it detects the stack, existing verification command and CI, configures Blueprint on the setup worktree, and opens one setup PR if needed. Merge that PR yourself. Check that ESSPI detects the merge and safely cleans up its own setup resources. Rerun setup to test idempotency. Do not delete any dirty worktree.
6. Once setup reports ready, open two Claude sessions as supported by the installed plugin and start:

```text
/esspi-ai-dev:team 1 "NS-101: Improve responsive navigation using docs/test-backlog.md"
/esspi-ai-dev:team 2 "NS-102: Expand footer using docs/test-backlog.md"
```

Approve plans and PR creation as required. Observe the live monitor, previews, independent worktrees, and merge detection. No setup or team commands have been executed for you.

To test the genuinely empty-project `/onboard` path, use a separate near-empty repository instead; this starter intentionally contains an existing app.
