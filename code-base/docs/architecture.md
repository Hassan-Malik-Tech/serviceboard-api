# Architecture Notes

This document describes the inherited application structure. The target behavior is defined separately in the root requirements.

## Runtime And Application Style

- frozen Node 20 runtime
- CommonJS modules
- Express 4
- PostgreSQL through handwritten `pg` queries
- JSON Schema request validation
- Jest and Supertest with a real test database

Keeping this style and runtime is an assignment constraint. Node 20 is end-of-life at the project snapshot and should be recorded as inherited operational risk. Compatible dependency patches are still allowed; old architecture does not require ignoring known package advisories.

## Code Boundaries

- `routes/` owns HTTP parsing, schema validation, status codes, and response envelopes.
- `models/` owns SQL and data-level behavior.
- `middleware/` owns cross-cutting authentication and authorization.
- `schemas/` defines accepted JSON request bodies.
- `helpers/` contains shared behavior with multiple callers.

## Domain

- **Accounts**: customer organizations receiving service
- **Sites**: physical locations belonging to accounts
- **Users**: internal staff with technician, dispatcher, manager, or admin roles
- **Work Orders**: service work linked to a site
- **Work Order Notes**: chronological staff notes
- **Work Order Events**: operational history rows

## Current Route Surface

- `POST /auth/token`
- `POST /auth/register`
- account CRUD under `/accounts`
- site reads under `/sites`
- user CRUD under `/users`
- work-order CRUD under `/work-orders`
- deprecated ticket reads under `/tickets`
- `GET /health`
- `GET /ready`

The API reference records the exact current behavior and envelopes.

## Database Access

`db.js` currently exports one connected `pg.Client`, and models issue queries through it. The test harness uses the same interface to wrap individual tests in transactions. The baseline has no separate per-operation transaction owner.

The root requirements define the target transaction guarantees and the allowed scope of any database-plumbing change.

## Schema Evolution

`serviceboard-schema.sql` is the canonical schema for a new database. `serviceboard.sql` creates local development and test databases, applies the canonical schema, and then runs retained upgrade migrations. Some overlap is expected because the migrations also describe how an older installation would reach the snapshot state.

New schema changes must be represented in both the fresh-install path and an incremental migration.

## Compatibility Boundary

The `dispatch-console-v1` consumer still uses `/tickets`. Its response envelopes, field projections, ordering, and headers are frozen even when `/work-orders` evolves. See `compatibility-notes.md`.
