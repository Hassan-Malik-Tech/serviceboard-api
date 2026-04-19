# Backlog

These are the highest-value follow-up tickets for the current codebase.

## P1

- Harden authorization so role checks match the actual business rules.
- Block inactive users from receiving tokens.
- Implement account filtering with route validation and dynamic SQL.
- Implement work-order filtering with route validation and dynamic SQL.

## P2

- Add `PATCH /work-orders/:id/status` with valid transition rules.
- Expose note creation at `POST /work-orders/:id/notes`.
- Write `work_order_events` rows for status changes and note creation.
- Enrich `GET /accounts/:handle` with sites and recent work orders.

## P3

- Add pagination metadata to list endpoints.
- Review indexes after filtering is implemented.
- Produce stronger public-facing API docs or a more complete Postman collection.
- Add dashboard-style summary endpoints for operational reporting.
