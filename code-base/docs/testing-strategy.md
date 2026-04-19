# Testing Strategy

The project uses a split testing strategy that mirrors a common Express/Postgres backend pattern.

## Model Tests

Model tests:

- hit the real test database
- verify actual SQL behavior
- check persisted rows and returned shapes
- are responsible for query correctness

Examples:

- `models/account.test.js`
- `models/user.test.js`
- `models/site.test.js`
- `models/workOrder.test.js`

## Helper Tests

Pure helpers deserve direct coverage when several models depend on them.

Examples:

- `helpers/sql.test.js`

## Route Tests

Route tests:

- use Supertest against the Express app
- verify auth behavior, validation, status codes, and response bodies
- should not re-test every low-level SQL detail already covered by model tests

Examples:

- `routes/auth.test.js`
- `routes/accounts.test.js`
- `routes/sites.test.js`
- `routes/users.test.js`
- `routes/workOrders.test.js`

## Transaction Pattern

The shared test harness:

- seeds representative data in `commonBeforeAll`
- starts a transaction in `commonBeforeEach`
- rolls back after each test in `commonAfterEach`

This keeps tests isolated without rebuilding the entire database for every single test.

## What Still Needs Tests

- role-based authorization once middleware is hardened
- account filtering
- work-order filtering
- status-transition workflow
- note creation and event logging
