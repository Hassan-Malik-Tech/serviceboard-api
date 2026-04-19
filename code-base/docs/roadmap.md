# Suggested Delivery Roadmap

## Phase 1: Stabilize

- review shared helpers and current response shapes before feature work
- review the test harness and baseline response contracts
- confirm the current behavior before making feature changes

## Phase 2: Authorization

- add role-based middleware
- harden accounts and users routes
- block inactive-user token creation

## Phase 3: Query Features

- implement account filtering
- implement work-order filtering
- add pagination and metadata where appropriate

## Phase 4: Workflow

- add status-transition endpoint
- enforce valid transition rules
- expose work-order notes
- start writing to `work_order_events`

## Phase 5: Production Polish

- enrich account detail responses
- add or refine indexes for your filter patterns
- verify Docker/CI setup
- document the API and key design decisions
- decide whether the `/tickets` compatibility alias can be retired
