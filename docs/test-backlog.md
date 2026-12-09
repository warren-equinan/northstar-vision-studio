# Test backlog — intentionally unimplemented

This roadmap contains synthetic tasks for testing parallel AI-assisted development. The initial site is deliberately simple. Complete only the ticket assigned to your team.

| ID | Feature | Primary ownership | Depends on |
| --- | --- | --- | --- |
| NS-101 | Responsive navigation | SiteHeader.tsx + new Header-specific CSS | None |
| NS-102 | Expanded footer | SiteFooter.tsx + new Footer-specific CSS | None |
| NS-103 | Service category filter | services route + new feature module | None |
| NS-104 | Location search | locations route + new feature module | None |
| NS-105 | Appointment enquiry | new appointment route + feature module | None |
| NS-106 | Header appointment link | SiteHeader.tsx | NS-101, NS-105 |

## NS-101 — Responsive navigation
- Add an accessible mobile menu with open/close controls and Escape support.
- Show active page state, including nested services routes.
- Preserve all navigation links and desktop behavior. Use new Header-specific CSS to avoid conflicts with NS-102.
- Test keyboard navigation and mobile widths.

## NS-102 — Expanded footer
- Add separate quick links and studio information columns plus a demo disclaimer.
- Use responsive layout, descriptive link labels and Footer-specific CSS.
- Preserve existing contact link. Do not edit the header or global layout.

## NS-103 — Service category filter
- Add All, Eye care and Eyewear choices; show the matching cards and empty state where applicable.
- Preserve service detail links and support keyboard interaction.
- Add pure filtering tests.

## NS-104 — Location search
- Search by studio name or city, case-insensitively; handle trimmed and empty queries.
- Add a clear action and accessible no-results message.
- Use local mock data; do not add maps or external APIs. Add search tests.

## NS-105 — Appointment enquiry
- Add `/appointment` with demo service and studio selection, date and contact fields.
- Validate required inputs and prevent past dates. No real submissions or persistence.
- Add unit tests for validation. Do not change the header yet.

## NS-106 — Header appointment link
- After NS-101 and NS-105 merge, add an accessible appointment link in the header on desktop and mobile.
- Confirm it points to `/appointment`; preserve other navigation.

## Recommended parallel test
Start NS-101 and NS-102 in separate Claude sessions after setup is complete and its PR is merged. They have separate component ownership and should not change shared styles unless essential. Review their previews and approve PR creation individually. Manually merge one PR and observe the coordinator's detection and the other team's safe synchronization. Use NS-106 to test dependent tasks, if supported by the installed plugin. For recovery, close a disposable team terminal mid-task and resume it without deleting its worktree.
