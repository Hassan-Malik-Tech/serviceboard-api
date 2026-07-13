# Compatibility Notes

ServiceBoard retains a small compatibility surface for `dispatch-console-v1`. The contract below is frozen while the main work-order API evolves.

## Frozen Read Surface

- `GET /tickets`
- `GET /tickets/:id`

These are deprecated aliases for work-order reads. They remain read-only.

The compatibility contract preserves:

- the `tickets` collection key
- the `ticket` detail key
- the current legacy field projections
- current ordering
- an unpaginated list
- no filtering effect from query parameters
- no work-order notes in detail responses

New filtering, pagination, metadata, notes, status, or write behavior added under `/work-orders` must not appear automatically under `/tickets`.

## Inherited Headers

- `Deprecation: true`
- `Sunset: Wed, 31 Mar 2027 00:00:00 GMT`
- `Link: </work-orders>; rel="successor-version"`

The boolean `Deprecation` value is a frozen pre-standard client convention. Preserve it for compatibility; do not describe it as current standards-compliant syntax.

The sunset date is interpreted relative to the April 18, 2026 project snapshot.

## Change Rule

Characterize this surface before changing shared work-order queries. Any deliberate compatibility change requires its own decision, tests, documentation, and migration plan; it must not occur as a side effect of a `/work-orders` feature.
