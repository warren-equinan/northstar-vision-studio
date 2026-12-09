# Architecture

Northstar Vision Studio is a fictional B2C eye-care website. Its audience is visitors exploring services, locations and enquiries. It is a disposable development sandbox, not a medical service or production website.

- Next.js App Router, React, TypeScript, CSS Modules and small global CSS utilities.
- `src/app/`: route-level server components, layout, metadata and 404 handling.
- `src/components/`: reusable site shell and service cards. Keep the header and footer in separate files.
- `src/lib/site.ts`: typed local demo data and lookup helpers.
- `src/features/contact/`: client form, pure validation and scoped styles.
- `tests/`: native Node test runner, no external test framework.
- `.github/workflows/ci.yml`: runs `npm run verify` on PRs and main.

Prefer server components for static content; add client components only for interaction. Use typed data, accessible labels, keyboard controls and CSS Modules for new component-specific styling. Use existing global design tokens and utilities. No external services, database, CMS, authentication or real customer data. Enquiries are validated in the browser only. Do not send or store real information.

Verification: `npm run verify` (lint, TypeScript, unit tests and Next.js build). For visual checks, run `npm run dev` and inspect desktop and mobile layouts. Update tests with behavior changes. Keep changes scoped to the assigned ticket.
