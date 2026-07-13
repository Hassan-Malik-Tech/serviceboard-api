# ServiceBoard Maintenance Assignment

> This file is the authoritative target contract. `code-base/docs/api-reference.md` documents the application as inherited until the implementation is updated.

The project snapshot is dated April 18, 2026. You are taking responsibility for an internal service-operations API used to coordinate field technicians across customer sites.

Your job is to assess, harden, and extend the system without rewriting it.

## How To Use This Brief

Inspect and run the inherited application before planning changes. Record the current route inventory, compatibility constraints, risks, misleading documentation, and proposed delivery order.

The backlog is stakeholder input, not a complete technical audit. Record any additional finding or unresolved risk only when it is supported by concrete code, data, test, or documentation evidence.

## Non-Negotiable Constraints

- Keep the existing application style:
  - CommonJS
  - Express 4
  - handwritten SQL with `pg`
  - JSON Schema validation
  - Jest + Supertest
- Keep the inherited Node 20 runtime for this assignment and document its end-of-life status as a known operational risk.
- Do not convert the project to Express 5, ESM, TypeScript, Prisma, Sequelize, or another ORM.
- Do not perform sweeping renames or restructure unrelated code merely because it looks old.
- Preserve existing response contracts unless this brief explicitly changes them.
- Keep route handlers focused on HTTP concerns. Authorization belongs in middleware; SQL and data-level workflow belong below the route layer.
- Use parameterized SQL for all request-derived values.
- Add or update tests for every intentional behavior change.
- Keep bootstrap SQL and incremental migrations coherent for both new and existing installations.

A focused change to database plumbing is allowed when required for safe transaction ownership. That exception does not authorize a general architecture rewrite.

## Baseline Contract

The inherited suite should be green before feature work begins. Existing tests characterize current behavior; they do not certify that permissive authorization or incomplete behavior is desirable.

Before changing behavior:

- run `npm ci`, `npm run db:setup`, `npm test`, and `npm run test:coverage`
- start the API on port `3002`
- call `/health` and `/ready`
- inspect routes, models, schemas, middleware, tests, seed data, bootstrap SQL, and migrations
- preserve the shared SQL helper's placeholder ordering and empty-input failure behavior
- characterize the frozen `/tickets` compatibility endpoints before changing shared work-order queries

Before implementation, write a baseline assessment and delivery plan based on the repository evidence.

## 1. Authentication And Authorization

### Error Semantics

- missing, malformed, invalid, or expired credentials: `401 Unauthorized`
- valid credentials without permission: `403 Forbidden`
- a missing target resource: `404 Not Found`
- a valid request that conflicts with current resource state: `409 Conflict`

Ordinary role checks should use the signed JWT claims. Resource-aware checks may load the target user or work order when ownership, assignment, or role hierarchy must be evaluated.

### Token Lifetime

- Tokens must have a configurable finite lifetime with an eight-hour default.
- Inactive users must not receive a token from `POST /auth/token`.
- Role and active-state changes affect newly issued tokens.
- Previously issued tokens may remain valid until expiry; server-side revocation and refresh tokens are out of scope.

### Public Registration

ServiceBoard manages internal staff. Retire anonymous `POST /auth/register` with a documented `410 Gone` response. `POST /users` becomes the only staff-provisioning endpoint.

### Accounts And Sites

| Operation | Allowed actors |
| --- | --- |
| Read accounts and sites | Any authenticated user |
| Create, update, or delete accounts | `manager`, `admin` |

### Users

| Operation | Target behavior |
| --- | --- |
| `POST /users` | `manager` or `admin`; managers may create only technicians or dispatchers |
| `GET /users` | `manager` or `admin` |
| `GET /users/:username` | the same user, `manager`, or `admin` |
| `PATCH /users/:username` profile fields | self-service for any role; managers may target technicians/dispatchers; admins may target any non-self user |
| `PATCH /users/:username` privileged fields | managers may target technicians/dispatchers; admins may target any non-self user |
| `DELETE /users/:username` | managers may target technicians/dispatchers; admins may target any non-self user |

Additional rules:

- Self-service fields are `firstName`, `lastName`, `email`, and `password` only.
- Privileged fields are `role` and `isActive`.
- No actor may change their own `role` or `isActive` through self-service.
- Managers can edit their own profile fields but cannot create, promote, modify, or delete another manager or admin.
- Only admins may assign the `manager` or `admin` role.
- `POST /users` returns `{ user }`; it must not mint a token for the newly created user.
- Self-deletion is not supported. Deactivation is the normal operational path.
- If hard deletion is blocked by historical references, return a controlled `409` and leave all related rows unchanged. Any unassign-and-delete sequence must be atomic and have a rollback test; do not expose a raw database error or partially unassign work orders.

### Work Orders And Notes

| Operation | Allowed actors |
| --- | --- |
| Read work orders | Any authenticated user |
| Create, generally update, or delete work orders | `dispatcher`, `manager`, `admin` |
| Perform an assigned technician status transition | that assigned technician |
| Add a work-order note | Any authenticated user |

For `POST /work-orders`:

- accepted fields are `siteId`, `title`, `description`, and optional `priority`, `assignedTo`, and `dueAt`
- `openedBy` comes from the authenticated username
- initial `status` is set by the server to `open`
- initial `completedAt` is `null`
- client-supplied `openedBy`, `status`, or `completedAt` is rejected
- `assignedTo` may be `null`; every non-null value on create or general update must identify an active technician, and an unknown, inactive, or non-technician assignee returns `400`

## 2. Account Filtering

`GET /accounts` must support these optional filters:

- `name`: case-insensitive partial match
- `city`: case-insensitive exact match
- `industry`: case-insensitive exact match
- `serviceTier`: `basic`, `priority`, or `enterprise`
- `isActive`: the literal string `true` or `false`

Requirements:

- allow only documented filter and pagination keys
- reject unknown keys or invalid values with `400`
- build parameterized SQL in the model layer
- omit unnecessary `WHERE` clauses when no filters are supplied
- order by name ascending, then handle ascending
- test individual filters, meaningful combinations, zero-result queries, and invalid values

## 3. Work-Order Filtering

`GET /work-orders` must support:

- `status`
- `priority`
- `assignedTo`
- `siteId`: a positive integer
- `accountHandle`
- `overdueOnly`: the literal string `true` or `false`

`overdueOnly=true` means:

- `due_at` is not null
- `due_at < CURRENT_TIMESTAMP`
- status is neither `completed` nor `cancelled`

`overdueOnly=false` applies no overdue predicate.

Requirements:

- reject unknown keys or invalid values with `400`
- keep filtering in the model layer
- preserve ordering by `createdAt DESC, id DESC`
- reuse the existing site join required by the response; do not add unrelated joins
- test combined filters, overdue and non-overdue fixtures, zero results, and invalid values

## 4. Pagination

Add pagination to `GET /accounts` and `GET /work-orders`.

- `page` defaults to `1`
- `pageSize` defaults to `20`
- maximum `pageSize` is `100`
- both values must be positive integers
- invalid values return `400`
- pagination is applied after filtering
- `total` counts the complete filtered result, not only the returned page
- `totalPages` is `0` when `total` is `0`
- a valid page beyond `totalPages` returns `200` with an empty collection, the requested `page` and `pageSize`, and the unchanged `total` and `totalPages`

Keep each existing collection key and add metadata:

```json
{
  "accounts": [],
  "pagination": {
    "page": 1,
    "pageSize": 20,
    "total": 0,
    "totalPages": 0
  }
}
```

Use the equivalent shape with `workOrders` for work-order results. Pagination for sites is outside the required scope.

## 5. Work-Order Status Workflow

Add:

`PATCH /work-orders/:id/status`

The request body is exactly:

```json
{
  "status": "in_progress"
}
```

Actor identity and timestamps never come from the request body.

### Transition Matrix

| From | Allowed destinations |
| --- | --- |
| `open` | `scheduled`, `in_progress`, `blocked`, `cancelled` |
| `scheduled` | `open`, `in_progress`, `blocked`, `cancelled` |
| `in_progress` | `blocked`, `completed`, `cancelled` |
| `blocked` | `scheduled`, `in_progress`, `completed`, `cancelled` |
| `completed` | none; terminal |
| `cancelled` | none; terminal |

Additional rules:

- An assigned technician may use only valid transitions ending in `in_progress`, `blocked`, or `completed`.
- Dispatchers, managers, and admins may use any edge in the matrix.
- An unassigned or differently assigned technician receives `403`.
- An invalid status or request shape returns `400`.
- An invalid or same-state transition returns `409` and creates no event.
- A missing work order returns `404`.
- `completedAt` is set by the server when entering `completed`.
- Clients never set `completedAt` directly.
- Success returns `200` with `{ workOrder }` containing the updated detail.

After this endpoint is introduced, general `PATCH /work-orders/:id` may update only:

- `title`
- `description`
- `priority`
- `assignedTo`
- `dueAt`

It must reject `status` and `completedAt`; no route may bypass transition validation.

## 6. Work-Order Notes

Add:

`POST /work-orders/:id/notes`

Requirements:

- request body is exactly `{ "body": "..." }`
- author identity comes from the authenticated user
- spoofed author or actor fields are rejected
- blank or whitespace-only bodies return `400`
- a missing work order returns `404`
- success returns `201` with `{ note }`
- `note` contains `id`, `workOrderId`, `authorUsername`, `body`, and `createdAt`
- `GET /work-orders/:id` includes notes ordered by `createdAt ASC, id ASC`
- event-history retrieval is outside the required scope

## 7. Transactional Event History

The required event coverage is deliberately narrow:

- a successful status transition writes `status_changed`
- successful note creation writes `note_added`

For `status_changed`:

- `actor_username` is the authenticated user
- `from_status` and `to_status` are populated
- `details` may remain `{}`

For `note_added`:

- `actor_username` is the authenticated user
- status columns are null
- `details` contains `{ "noteId": <created-note-id> }`

Atomicity requirements:

- a status update and its event commit or roll back together
- a note and its event commit or roll back together
- transition validation, assignment authorization, the update, and event insertion use one owned database transaction
- lock the work-order row during status transitions so concurrent requests cannot both validate stale state
- route handlers must not contain transaction commands
- do not issue unsafe nested transaction commands inside the test harness's outer transaction

The inherited database module exports one shared `pg.Client`. You may make a focused connection-management change, while keeping `pg` and handwritten SQL, to establish safe per-operation transaction ownership.

Add one failure-path test for each required multi-write workflow, proving the first write is rolled back when its event write fails. A focused injected failure is acceptable.

This is operational event history, not an immutable compliance log: deleting a work order still cascades its events.

## 8. Richer Account Detail

Change `GET /accounts/:handle` to return:

```json
{
  "account": {},
  "sites": [],
  "recentWorkOrders": []
}
```

- `sites` contains all account sites ordered by `id ASC`
- `recentWorkOrders` contains at most five work orders
- exclude `completed` and `cancelled` work orders
- order recent work orders by `createdAt DESC, id DESC`
- avoid one-query-per-site behavior
- document and test the exact returned fields

## 9. Frozen `/tickets` Compatibility Contract

`dispatch-console-v1` is an existing client in the project context, and its contract is a required maintenance constraint.

The compatibility routes must remain read-only and preserve:

- `GET /tickets` and `GET /tickets/:id`
- `tickets` and `ticket` response keys
- their existing legacy field projections
- ordering
- unpaginated list behavior
- the inherited `Deprecation`, `Sunset`, and `Link` header values

The boolean `Deprecation: true` value is an inherited pre-standard client convention, not a claim of current HTTP-standard syntax.

New `/work-orders` filters, pagination metadata, and detail notes must not leak into `/tickets`. Query parameters sent to `/tickets` continue to have no filtering or pagination effect. Do not add compatibility aliases for new write endpoints.

Add characterization tests before changing shared work-order queries and regression tests afterward.

## 10. Query Performance And Database Care

- Review existing indexes before adding new ones.
- An index is not required when the existing query shape and indexes are sufficient.
- If you add an index, use an incremental migration and document the query pattern it supports.
- Record `EXPLAIN` evidence where it is meaningful, while recognizing that the tiny seed dataset may favor sequential scans.
- Keep the canonical bootstrap schema and upgrade migrations compatible.
- Do not use string interpolation for request values.

## 11. Documentation And Operational Readiness

The completed project must include:

- an updated README with accurate setup and verification steps
- an API reference describing the final current behavior, not future intentions
- documented authorization, transaction, and compatibility decisions
- a documented Node 20 risk assessment and future upgrade recommendation, without performing the runtime migration in this assignment
- a current changelog under `Unreleased`
- verified fresh-clone installation with `npm ci`
- verified database setup, full tests, coverage, server startup, `/health`, `/ready`, and smoke checks
- a dependency audit with compatible fixes applied and any remaining advisory explicitly assessed

Do not use `npm audit fix --force` or major dependency upgrades without understanding the resulting compatibility changes.

A correctly located PostgreSQL-backed CI workflow is a useful completion improvement but is not required by the core assignment. Docker, OpenAPI, and Postman artifacts are optional.

## Testing Acceptance

Tests must cover at least:

- every allowed and forbidden role path
- self-service versus privileged user fields
- manager/admin hierarchy boundaries
- referenced-user deletion conflict and rollback behavior
- inactive-user authentication and token expiry
- retired public registration
- authenticated work-order authorship and spoof rejection
- active-technician assignment validation
- each filter and meaningful filter combinations
- pagination boundaries and filtered totals
- every workflow edge, terminal state, no-op transition, and technician assignment rule
- note validation, authorship, and deterministic ordering
- event contents and transaction rollback on failure
- frozen `/tickets` envelopes, fields, ordering, headers, and unpaginated behavior
- existing shared-helper behavior

Model tests should verify SQL and persistence against PostgreSQL. Route tests should emphasize validation, authorization, status codes, and response contracts. Do not duplicate every model-level assertion at the route layer.

## Definition Of Done

The assignment is complete when:

- all required behavior above is implemented
- the full suite passes from a recreated test database
- statement and line coverage remain at or above 90%, and every new authorization or workflow branch is directly exercised
- no status or authorship bypass remains
- required multi-write operations are atomic
- `/tickets` compatibility tests prove the frozen contract survived
- migrations and bootstrap SQL agree
- current docs match current behavior
- setup and smoke checks succeed from a clean install
- the Git history consists of understandable, reviewable maintenance changes

## Explicitly Out Of Scope

Complete the required maintenance story before considering:

- generalized event logging for every update
- event-history read endpoints
- refresh tokens or server-side token revocation
- soft-delete/archive workflows
- SLA calculations and breach flags
- assignment-history reporting
- dashboard summary endpoints
- CSV import
- Express 5, ESM, TypeScript, or ORM migration
- a Node.js runtime migration
- Docker, OpenAPI, or Postman deliverables
