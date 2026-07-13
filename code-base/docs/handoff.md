# Maintainer Handoff

**Snapshot date:** April 18, 2026

## Product Context

ServiceBoard is an internal dispatch API used by operations staff to manage customer accounts, view service sites, administer staff, and coordinate field work orders.

The route layer and database did not evolve at the same pace. Operations reports that some documented search controls do not affect results, permission behavior varies between screens, and work-order notes visible in internal planning are not available through the API.

## Known Consumers

The current dispatch UI uses `/accounts`, `/sites`, `/users`, and `/work-orders`.

One older client, `dispatch-console-v1`, still calls read-only `/tickets` routes and depends on their old response keys. Its replacement was delayed. Do not assume that changing a shared model leaves that compatibility surface unchanged.

## Repository Context

- Repository history begins with the version 1.2.0 import; earlier Git history is not available.
- The changelog summarizes the known releases before that import.
- The API reference describes current behavior more reliably than inline future-facing comments.
- The bootstrap schema and retained migrations overlap because new installations and upgrades used different paths.
- Existing tests are considered part of the maintenance contract, even when a test captures behavior scheduled to change.

## Operational Symptoms

- Staff access is broader than operations expects.
- Inactive accounts have inconsistent authentication behavior.
- Dispatch lists cannot reliably narrow large result sets.
- Work-order state changes have no dependable operational history.
- Account detail requires several client requests.

These symptoms are initial reports, not a complete technical audit. Verify them and record any additional risks supported by the code, tests, data, or documentation.
