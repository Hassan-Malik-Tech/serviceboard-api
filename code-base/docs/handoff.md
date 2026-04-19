# Maintainer Handoff

This note simulates the kind of context a new developer might receive when taking over the API.

## Product Context

ServiceBoard is an internal dispatch API used by operations staff to:

- manage customer accounts
- view active service sites
- manage internal staff users
- create and track work orders

The frontend currently relies on a subset of this API. Several tables were added ahead of full product rollout, so parts of the schema are ahead of the route layer.

## Current Pain Points

- role checks are incomplete
- inactive staff accounts are not blocked at login
- account/work-order filtering never got finished
- note and event history support exists in the schema but not in the routes
- account detail responses are too shallow for dispatch dashboards
- the legacy `tickets` alias still exists for backward compatibility with the older dispatch-console-v1 client

## What To Be Careful About

- do not rewrite the stack just because it is old
- do not move business logic into routes
- keep SQL changes incremental and test-backed
- preserve existing response shapes unless you intentionally document a breaking change

## Suggested First Tasks

1. review the shared SQL helper and current response shapes before changing behavior
2. add role-aware middleware
3. harden accounts and users routes
4. block inactive-user token creation
5. implement account filtering
6. implement work-order filtering

## Team Expectations

- small, reviewable changes
- solid tests
- clear docstrings
- no unnecessary framework churn
