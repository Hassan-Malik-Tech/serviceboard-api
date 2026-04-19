# Compatibility Notes

ServiceBoard still exposes a small compatibility surface for older internal consumers.

## Deprecated Alias

- `GET /tickets`
- `GET /tickets/:id`

These routes are deprecated compatibility aliases for:

- `GET /work-orders`
- `GET /work-orders/:id`

Responses include standard deprecation signaling:

- `Deprecation: true`
- `Sunset: Wed, 31 Mar 2027 00:00:00 GMT`
- `Link: </work-orders>; rel="successor-version"`

## Why This Exists

An older internal dispatch client still expects the `tickets` naming and the `ticket` / `tickets` response keys. The compatibility routes are intentionally read-only and should not be extended with new behavior.

New code should use `/work-orders`.
