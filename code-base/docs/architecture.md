# Architecture Notes

ServiceBoard follows a deliberately old-school Express API structure:

- `routes/` own HTTP concerns, request validation, and response shapes
- `models/` own SQL and data-level business logic
- `middleware/` owns cross-cutting auth behavior
- `schemas/` define request payload contracts

## Current Domain

- **Accounts**: customer organizations receiving service
- **Sites**: physical locations tied to accounts
- **Users**: internal staff with roles (`technician`, `dispatcher`, `manager`, `admin`)
- **Work Orders**: service tickets linked to a site
- **Work Order Notes**: activity notes on a work order
- **Work Order Events**: intended audit/history table, not fully used yet

## Current Route Surface

- `POST /auth/token`
- `POST /auth/register`
- `GET|POST|PATCH|DELETE /accounts`
- `GET /sites`
- `GET /sites/:id`
- `GET|POST|PATCH|DELETE /users`
- `GET|POST|PATCH|DELETE /work-orders`
- `GET /health`

## Inherited Constraints

- The team decided not to rewrite to a framework or ORM.
- JWTs already contain role information, and you are expected to use that for authorization decisions.
- Tests are part of the maintainability contract. New features should continue the model-vs-route testing split already in place.
- The monolithic `serviceboard.sql` bootstrap remains because new developers still use it, even though migrations now exist too.

## Design Intent

This project is meant to feel like a backend you inherited mid-stream:

- broad enough to require understanding relationships
- small enough to finish without becoming a six-week build
- opinionated enough that careless rewrites would obviously be the wrong move
