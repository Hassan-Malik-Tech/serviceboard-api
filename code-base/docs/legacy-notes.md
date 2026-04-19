# Legacy Notes

These notes are meant to simulate the kind of handoff context you might inherit on a real team.

## Known Gaps

- Auth is only enforcing "logged in" in most routes, even though the token already contains a `role`.
- Inactive users can still obtain a fresh token through `/auth/token`.
- `GET /accounts` advertises filtering, but the model currently returns everything.
- `GET /work-orders` advertises filtering, but the model currently returns everything.
- Work-order notes exist in the database but are not yet exposed by the API.
- `work_order_events` exists for audit history, but no route/model code writes to it yet.
- The deprecated `/tickets` compatibility alias still exists for dispatch-console-v1 and should not gain new capabilities.

## Non-Goals

- Do not rewrite to TypeScript.
- Do not convert to Express 5.
- Do not replace handwritten SQL with an ORM.
- Do not rename every file just because the codebase is old.

## Smells You Should Tolerate

- Some docs are slightly ahead of the implementation.
- Some route authorization is intentionally too permissive.
- The bootstrap SQL and migrations overlap a little because the project evolved over time.

## Smells You Should Fix

- incorrect or missing authorization
- undocumented helper behavior
- missing tests for new business logic
- dynamic filtering that has not actually been implemented
- workflow/state logic without a durable audit trail
