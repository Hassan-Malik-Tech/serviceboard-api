# ServiceBoard Legacy API Requirements

**This is a backend maintenance and extension exercise, not a greenfield build.**  
You are simulating inheriting an internal service-operations API that coordinates field technicians across customer sites.

The database already models accounts, sites, users, work orders, notes, and event history. The application already exposes several routes. The problem is that the implementation is incomplete, authorization is too permissive, some docs are ahead of the code, and several features that matter operationally are still missing.

Your job is to extend this system without rewriting it.

## What This Project Is Testing

This project is designed to show whether you can:

- enter an inherited backend and understand it quickly
- preserve existing conventions instead of rewriting by reflex
- tighten authorization cleanly
- extend relational queries without breaking behavior
- add business workflow rules to an existing API
- improve tests and documentation while shipping features
- leave the codebase more maintainable than you found it

## Non-Negotiable Constraints

- Keep the existing stack and style:
  - CommonJS
  - Express 4
  - handwritten SQL with `pg`
  - JSON Schema validation
  - Jest + Supertest
- Do not convert this project to Express 5, ESM, TypeScript, Prisma, Sequelize, or another ORM.
- Do not do a sweeping rename/refactor just because the code is older-style.
- New work should fit the codebase you inherited.

## Current Snapshot

The codebase already includes:

- auth routes and JWT token generation
- accounts CRUD
- users CRUD
- sites read endpoints
- work-orders CRUD
- a schema with `work_order_notes` and `work_order_events`
- baseline tests
- bootstrap SQL, incremental migrations, Docker, and CI artifacts
- maintainer docs in `code-base/docs/`

The current snapshot still has debt:

- authorization is too loose in many routes
- inactive users can still obtain tokens
- account filtering is documented but not implemented
- work-order filtering is documented but not implemented
- work-order notes are present in the DB but not yet exposed
- work-order events exist but are not being written
- account detail responses are too shallow
- shared helper behavior should be preserved if you refactor around it

## General Quality Requirements

- Every new function and route should be documented clearly.
- Keep business logic in models and focused middleware, not scattered through routes.
- Validate request inputs in routes, but implement query/filter behavior in models.
- Prefer the smallest SQL needed for the request.
- Add tests for every new behavior you introduce.
- Maintain or improve the current code organization.

## Part One: Codebase Review and Baseline Verification

Before you change behavior:

- read the routes, models, middleware, and tests
- read the docs under `code-base/docs/`
- inspect the schema, seed data, and migrations
- run the test suite with `jest -i`
- start the server on port `3002`

Document for yourself what is already implemented, what is misleadingly documented, and what is missing.

## Part Two: Preserve Shared Helper Behavior

`helpers/sql.js` already has direct coverage because multiple models depend on it.

You must:

- read the helper and its tests before changing update logic in any model
- preserve its placeholder numbering behavior
- preserve its empty-input failure behavior
- extend its tests if you change its interface or supported mappings

This is a small maintenance task, but it is exactly the kind of dependency awareness strong backend engineers actually handle.

## Part Three: Authorization Hardening

The JWT payload already includes `role`. Use that.

Do **not** add a database lookup on every request just to decide permissions when the token already has the necessary information.

### Roles

- `technician`
- `dispatcher`
- `manager`
- `admin`

### Accounts

- `GET /accounts` and `GET /accounts/:handle` should remain available to any logged-in user
- `POST /accounts`, `PATCH /accounts/:handle`, and `DELETE /accounts/:handle` should be restricted to `manager` or `admin`

### Sites

- `GET /sites` and `GET /sites/:id` should remain available to any logged-in user

### Users

- `POST /users` should be restricted to `manager` or `admin`
- `GET /users` should be restricted to `manager` or `admin`
- `GET /users/:username`, `PATCH /users/:username`, and `DELETE /users/:username` should be allowed only for:
  - that same user
  - `manager`
  - `admin`

### Work Orders

- any logged-in user can view work orders
- `dispatcher`, `manager`, and `admin` can create work orders
- `dispatcher`, `manager`, and `admin` can perform general work-order updates
- `dispatcher`, `manager`, and `admin` can delete work orders
- technicians must not be able to perform general write operations on work orders

### Auth Requirement

- inactive users must not be able to obtain a token from `POST /auth/token`

### Design Requirement

Solve authorization through middleware. Keep route handlers thin.

## Part Four: Account Filtering

`GET /accounts` currently advertises filtering but returns everything.

Implement support for these optional filters:

- `name`: case-insensitive partial match
- `city`: case-insensitive exact match
- `industry`: case-insensitive exact match
- `serviceTier`: one of `basic`, `priority`, `enterprise`
- `isActive`: `true` or `false`

### Requirements

- validate allowed filter keys in the route
- reject invalid keys with `400`
- keep filter behavior in the model
- generate SQL dynamically
- avoid unnecessary `WHERE` logic when no filters are present
- add model tests for multiple combinations
- add route tests for valid and invalid query strings

## Part Five: Work-Order Filtering and Listing Quality

`GET /work-orders` currently advertises filtering but returns everything.

Implement support for these optional filters:

- `status`
- `priority`
- `assignedTo`
- `siteId`
- `accountHandle`
- `overdueOnly=true`

### Requirements

- validate filter keys in the route
- implement filtering in the model
- join only when a given filter requires it
- preserve a stable, documented sort order
- add comprehensive tests for combined filters

## Part Six: Work-Order Status Workflow

Add a focused endpoint:

`PATCH /work-orders/:id/status`

### Allowed Statuses

- `open`
- `scheduled`
- `in_progress`
- `blocked`
- `completed`
- `cancelled`

### Transition Rules

- `completed` cannot move back to another state
- `cancelled` cannot move back to another state
- only a technician assigned to that work order may perform technician-level updates
- technicians may only move an assigned work order into:
  - `in_progress`
  - `blocked`
  - `completed`
- `dispatcher`, `manager`, and `admin` may perform any valid transition
- `completedAt` must be set when a work order becomes `completed`
- `completedAt` must be cleared when a work order is not completed, unless your design explicitly documents a different rule and applies it consistently

### Event Requirement

Every successful status transition must create a row in `work_order_events`.

## Part Seven: Work-Order Notes

Add:

`POST /work-orders/:id/notes`

### Requirements

- any logged-in user can add a note
- the note author must come from the authenticated user, not the request body
- return the created note
- write a `work_order_events` row for the note
- `GET /work-orders/:id` should now include notes ordered by `created_at`

## Part Eight: Richer Account Detail

Improve `GET /accounts/:handle` so that it includes:

- the account
- all of its sites
- recent non-completed work orders for that account

You may choose the exact response shape, but it must be clearly documented and tested.

Do this efficiently. Avoid obviously wasteful query patterns.

## Part Nine: Pagination and Metadata

Add pagination to these list endpoints:

- `GET /accounts`
- `GET /work-orders`
- optionally `GET /sites` if you decide the response shape benefits from consistency

### Requirements

- support `page` and `pageSize`
- validate both values
- return useful metadata such as:
  - `page`
  - `pageSize`
  - `total`
  - `totalPages`
- keep filtering and pagination logic coherent together

## Part Ten: Query Performance and Database Care

This codebase is big enough now that query quality matters.

You must:

- review the provided migrations and bootstrap SQL
- add any additional indexes needed for the filters you introduce
- document why those indexes exist

If you add indexes, treat them like deliberate engineering work, not random database decoration.

## Part Eleven: API Documentation

You must improve API discoverability beyond inline comments.

Choose one:

- a strong OpenAPI spec
- a strong Postman collection with examples
- a carefully written endpoint reference in `docs/`

Whatever you choose must be coherent enough that another developer could use the API without reading the route source first.

## Part Twelve: Production-Readiness Pass

The finished project should not stop at basic feature completion.

Perform a final pass on:

- README quality
- developer setup instructions
- Docker/dev workflow sanity
- CI sanity
- error-response consistency
- docs for major workflow decisions

## Testing Expectations

- model tests should verify real database behavior
- route tests should focus on validation, auth, status codes, and response bodies
- new business rules must have direct tests
- status transitions and event writing must be tested carefully

## What A Strong Finished Project Looks Like

A strong finished version of ServiceBoard will:

- feel like work done inside an inherited backend, not a rewrite
- show thoughtful RBAC and workflow modeling
- use SQL joins and dynamic filtering responsibly
- expose a believable service-operations domain
- preserve code organization while extending it
- have credible docs, tests, and developer experience

## Strong Finished Project Signals

If you want this to become a genuinely strong finished project, it should communicate all of the following:

- you can work in an older Express codebase
- you can ship features without rewriting the world
- you can model workflow/state logic
- you can reason about relational data and query performance
- you can leave behind better tests and docs than you inherited

## Further Study

If all required work is complete and high quality, strong extensions include:

- SLA deadline calculations and breach flags
- assignment history and reassignment auditing
- soft-delete/archive behavior for accounts
- CSV import for sites or work orders
- dashboard summary endpoints for dispatch teams
- seed scenarios that better simulate real operational load
