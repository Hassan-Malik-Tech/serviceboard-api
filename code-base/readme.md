# ServiceBoard Legacy Codebase

ServiceBoard is a legacy-style service operations API for managing customer accounts, sites, internal users, and field-service work orders.

This codebase is intentionally designed to feel like something you inherited from a previous team:

- CommonJS modules
- Express 4
- handwritten SQL with `pg`
- JSON Schema validation
- mixed documentation depth
- good baseline tests, plus clear technical debt and authorization gaps

The goal is not to modernize the stack. The goal is to extend and harden an older backend responsibly.

## What Is Already Here

- JWT auth with role information in the token payload
- accounts CRUD
- users CRUD
- sites read endpoints
- work-orders CRUD
- PostgreSQL schema for accounts, users, sites, work orders, notes, and work-order events
- transactional test harness with representative seed data
- bootstrap SQL plus incremental migrations
- Docker and GitHub Actions artifacts
- maintainer docs, handoff notes, backlog, and API reference

## What Is Intentionally Wrong or Incomplete 

- authorization is still too loose across much of the app
- inactive users can still authenticate
- account filtering is documented but not implemented
- work-order filtering is documented but not implemented
- work-order notes and status-transition workflow are not exposed yet
- account detail enrichment is missing
- there is no audit-log behavior using `work_order_events`

## Why This Repo Matters

The codebase already has enough working code that the right move is not "rewrite everything." The real work is:

- tighten RBAC
- extend relational queries carefully
- add workflow rules without breaking existing behavior
- improve docs, tests, and developer experience without causing churn

That is exactly the maintenance story many backend projects fail to show clearly.

## Quick Demo Credentials

The test harness and seed data use these example internal users:

- `admin1 / password1`
- `manager1 / password1`
- `dispatcher1 / password1`
- `tech1 / password1`
- `tech2 / password2`
- `inactive1 / password1`

Use these only for local demo/dev purposes.

## Quick Demo Flow

1. Authenticate with `POST /auth/token`
2. List accounts with `GET /accounts`
3. Inspect sites with `GET /sites`
4. List work orders with `GET /work-orders`
5. Confirm the health check with `GET /health`

## Project Layout

- `app.js`: app wiring and global middleware
- `models/`: data-access and query logic
- `routes/`: route handlers and request validation
- `schemas/`: JSON Schema request contracts
- `docs/`: maintainer notes, architecture context, API reference, backlog, and handoff material
- `migrations/`: incremental SQL changes showing how the data model evolved

## Related Docs

- [docs/api-reference.md](./docs/api-reference.md)
- [docs/architecture.md](./docs/architecture.md)
- [docs/compatibility-notes.md](./docs/compatibility-notes.md)
- [docs/runbook.md](./docs/runbook.md)
- [docs/testing-strategy.md](./docs/testing-strategy.md)
- [docs/handoff.md](./docs/handoff.md)
- [docs/legacy-notes.md](./docs/legacy-notes.md)
- [docs/backlog.md](./docs/backlog.md)
- [docs/roadmap.md](./docs/roadmap.md)
- [CHANGELOG.md](./CHANGELOG.md)
- [docs/serviceboard.postman_collection.json](./docs/serviceboard.postman_collection.json)

## Setup

Local development expects a gitignored `.env` file. This repo includes
`.env.example` as the committed template and a local `.env` for this machine.
The app fails fast if `SECRET_KEY` is missing.

Required local variables:

```env
PORT=3002
SECRET_KEY=your-local-dev-secret
DATABASE_URL=postgresql:///serviceboard
TEST_DATABASE_URL=postgresql:///serviceboard_test
```

Create the databases:

```bash
psql < serviceboard.sql
```

Or use the helper script:

```bash
npm run db:setup
```

Or bootstrap everything in one shot:

```bash
./scripts/bootstrap.sh
```

Install dependencies:

```bash
npm install
```

Run the tests:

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

The default port is `3002`. The basic health endpoint is `GET /health`.
The database-backed readiness endpoint is `GET /ready`.

## Project Framing

If you finish this project well, the repo demonstrates:

- ability to work in an older Express codebase
- comfort with JWT auth and RBAC
- relational modeling and SQL query work
- workflow/state-transition thinking
- respect for docs, tests, and incremental delivery
- comfort maintaining compatibility shims while moving the codebase forward
