# Testing Strategy

This document describes the inherited test contract. Target acceptance coverage is defined in the root requirements.

## Baseline Principle

The complete inherited suite should pass before maintenance work begins. A passing baseline test records current behavior; it does not necessarily endorse that behavior as secure or final.

When a ticket intentionally changes a contract:

1. identify the tests that characterize the old behavior
2. add missing negative or edge coverage
3. change the implementation and expected contract together
4. rerun unaffected regression and compatibility tests

## Model Tests

Model tests use the real PostgreSQL test database to verify SQL, persisted state, ordering, errors, and returned data shapes.

Current examples:

- `models/account.test.js`
- `models/user.test.js`
- `models/site.test.js`
- `models/workOrder.test.js`

## Route Tests

Route tests use Supertest against the Express app. They focus on request validation, authentication, authorization, HTTP status, response envelopes, and public field names.

They should not duplicate every low-level query assertion already owned by model tests.

## Helper Tests

Shared helpers have direct coverage when several models depend on their exact output. `helpers/sql.test.js` protects placeholder numbering, column mapping, value ordering, and empty-update behavior.

## Test Isolation

For each suite, `_testCommon.js`:

- truncates and seeds representative data in `commonBeforeAll`
- begins a transaction before each test
- rolls back after each test
- closes that suite's database client after all tests

Jest runs in-band because suites use a shared local test database and global client pattern.

## Compatibility Tests

`routes/tickets.test.js` is characterization coverage for the frozen compatibility API. Before changing shared work-order listing or detail behavior, expand those tests to cover the complete legacy envelope, field projection, ordering, headers, and unpaginated behavior.

## Transaction Tests

The root requirements define the transaction and rollback acceptance criteria. Any added transaction tests must coexist safely with the outer transaction used by the inherited test harness.

## Completion Verification

Run focused tests during development, then recreate the test database and run:

```bash
npm test
npm run test:coverage
```

Review branch coverage for authorization and workflow decisions rather than relying only on an aggregate percentage.
