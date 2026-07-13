# ServiceBoard API

ServiceBoard is an Express/PostgreSQL API for customer accounts, service sites, internal staff, and field-service work orders.

This directory contains the runnable application for the ServiceBoard maintenance assignment. The API reference describes the snapshot as it currently behaves; the root requirements define the target behavior.

## Application Style

- CommonJS modules
- Express 4
- handwritten SQL through `pg`
- JSON Schema request validation
- Jest and Supertest against a real PostgreSQL test database
- route, model, middleware, and schema separation

The application remains on Node 20 and an older Express/CommonJS style. Node 20 is end-of-life and retained as an inherited project constraint; that risk should be documented rather than hidden.

## Current Surface

- JWT authentication
- accounts CRUD
- internal users CRUD
- site reads
- work-order CRUD
- `/health` and database-backed `/ready` checks
- deprecated read-only `/tickets` compatibility routes
- schema support for work-order notes and operational events
- bootstrap SQL, incremental migrations, seed data, and local scripts

Treat the code, tests, API reference, handoff, and backlog as separate evidence sources. They may not describe exactly the same future state.

## Project Layout

- `app.js`: Express wiring and global middleware
- `server.js`: process entry point
- `routes/`: HTTP handling and request validation
- `models/`: SQL and data-level behavior
- `middleware/`: cross-cutting authentication behavior
- `schemas/`: JSON Schema request contracts
- `migrations/`: upgrade SQL retained alongside the canonical bootstrap schema
- `docs/`: current API, architecture, compatibility, testing, and operational notes
- `_testCommon.js`: representative fixtures and test isolation helpers

## Prerequisites

- Node.js 20
- PostgreSQL and the `psql` client
- a local PostgreSQL role that can create the `serviceboard` and `serviceboard_test` databases
- `curl` for the smoke script

## Fresh-Clone Setup

From this `code-base` directory:

```bash
cp .env.example .env
npm ci
npm run db:setup
npm test
```

`npm run db:setup` is a destructive local-development command. It drops and recreates both ServiceBoard databases; never point these variables at shared or production data.

The equivalent helper performs environment-file creation, dependency installation, database setup, and the baseline suite:

```bash
./scripts/bootstrap.sh
```

Review the newly created `.env` before using it outside isolated local development.

## Environment

```env
PORT=3002
SECRET_KEY=replace-me
DATABASE_URL=postgresql:///serviceboard
TEST_DATABASE_URL=postgresql:///serviceboard_test
```

The app fails fast when `SECRET_KEY` is missing.

## Local Commands

Run the suite:

```bash
npm test
```

Run coverage:

```bash
npm run test:coverage
```

Start the API:

```bash
npm run dev
```

In a second terminal, verify liveness and database readiness:

```bash
./scripts/smoke.sh
```

The default base URL is `http://localhost:3002`.

## Development Seed Credentials

After `npm run db:setup`, these seeded users all use `password1`:

- `admin1` (`admin`)
- `manager1` (`manager`)
- `dispatcher1` (`dispatcher`)
- `tech1` (`technician`)
- `tech2` (`technician`)
- `inactive1` (`technician`, inactive)

Use them only against the local seed database.

## Quick Baseline Walkthrough

1. Authenticate through `POST /auth/token`.
2. Read `GET /accounts` and `GET /accounts/:handle`.
3. Inspect `GET /sites` and `GET /sites/:id`.
4. Read `GET /work-orders` and `GET /work-orders/:id`.
5. Compare `/work-orders` with the deprecated `/tickets` compatibility responses.
6. Confirm `/health` and `/ready` return successful checks.

## Maintainer Documentation

- [API reference](./docs/api-reference.md): inherited behavior as currently implemented
- [Architecture](./docs/architecture.md): code and data boundaries
- [Compatibility notes](./docs/compatibility-notes.md): frozen `/tickets` contract
- [Handoff](./docs/handoff.md): product and operational context
- [Backlog](./docs/backlog.md): stakeholder work-item index
- [Testing strategy](./docs/testing-strategy.md): current test harness and contract
- [Runbook](./docs/runbook.md): local operation and troubleshooting
- [Changelog](./CHANGELOG.md): inherited release notes and current project changes

The authoritative target contract is [the root requirements](../requirements.md).
