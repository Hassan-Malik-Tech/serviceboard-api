# ServiceBoard Legacy

ServiceBoard is an inherited Express/PostgreSQL maintenance assignment. The repository starts with a functioning internal service-operations API that must be assessed, hardened, and extended without replacing its architecture.

## Project Status

The inherited application is runnable and its existing test suite is green. The maintenance work in `requirements.md` has not yet been implemented.

## Objective

Maintain and extend an existing backend while preserving its established contracts and technical constraints. The work includes authorization hardening, relational filtering, pagination, work-order workflow rules, transactional event history, testing, and operational documentation.

## Project Structure

- [requirements.md](./requirements.md): target behavior and acceptance criteria
- [code-base](./code-base): runnable inherited application
- [code-base/readme.md](./code-base/readme.md): setup and local operation
- [code-base/docs/api-reference.md](./code-base/docs/api-reference.md): current API behavior
- [code-base/docs/architecture.md](./code-base/docs/architecture.md): current code and data boundaries
- [code-base/docs/handoff.md](./code-base/docs/handoff.md): product and operational context
- [code-base/docs/compatibility-notes.md](./code-base/docs/compatibility-notes.md): frozen legacy-client contract

## Start Here

1. Set up and run the application from `code-base`.
2. Read the handoff, architecture, API reference, tests, schema, seed data, and migrations.
3. Record the current route behavior, compatibility constraints, and technical risks.
4. Read [requirements.md](./requirements.md) and create a delivery plan.
5. Implement the requirements in small, test-backed changes.

## Inherited Constraints

- Node 20
- CommonJS
- Express 4
- handwritten PostgreSQL queries through `pg`
- JSON Schema validation
- Jest and Supertest
- read-only `/tickets` compatibility routes

Node 20 is end-of-life and remains the project's current runtime. Document the risk, but do not perform a runtime migration as part of the current requirements.
