# API Reference

> **Inherited baseline contract.** This document records the application as currently implemented. It is not the target contract in the root requirements. Update it only when implemented behavior changes.

This document summarizes the current endpoints and the most important request/response shapes.

Base URL for local development:

```text
http://localhost:3002
```

## Health

### `GET /health`

Returns:

```json
{
  "ok": true
}
```

### `GET /ready`

Returns:

```json
{
  "ok": true,
  "checks": {
    "db": "up"
  }
}
```

## Auth

### `POST /auth/token`

Request:

```json
{
  "username": "tech1",
  "password": "password1"
}
```

Response:

```json
{
  "token": "jwt-token"
}
```

### `POST /auth/register`

Request:

```json
{
  "username": "new-tech",
  "password": "password123",
  "firstName": "New",
  "lastName": "Tech",
  "email": "new-tech@test.com"
}
```

Response:

```json
{
  "token": "jwt-token"
}
```

## Accounts

### `GET /accounts`

Current behavior:

- requires login
- returns all accounts
- query parameters do not currently filter the result

Response:

```json
{
  "accounts": [
    {
      "handle": "acme-facilities",
      "name": "Acme Facilities",
      "industry": "manufacturing",
      "city": "Toronto",
      "serviceTier": "enterprise",
      "isActive": true
    }
  ]
}
```

### `POST /accounts`

Request:

```json
{
  "handle": "beacon-logistics",
  "name": "Beacon Logistics",
  "industry": "logistics",
  "city": "London",
  "serviceTier": "priority",
  "isActive": true
}
```

### `GET /accounts/:handle`

The current response returns only the flat account object.

### `PATCH /accounts/:handle`

Allowed fields:

- `name`
- `industry`
- `city`
- `serviceTier`
- `isActive`

### `DELETE /accounts/:handle`

Response:

```json
{
  "deleted": "summit-retail"
}
```

## Sites

### `GET /sites`

Supports optional query param:

- `accountHandle`

Response:

```json
{
  "sites": [
    {
      "id": 1,
      "accountHandle": "acme-facilities",
      "label": "Acme West Plant",
      "city": "Toronto",
      "state": "ON",
      "timezone": "America/Toronto",
      "isActive": true
    }
  ]
}
```

### `GET /sites/:id`

Response:

```json
{
  "site": {
    "id": 1,
    "accountHandle": "acme-facilities",
    "accountName": "Acme Facilities",
    "label": "Acme West Plant",
    "city": "Toronto",
    "state": "ON",
    "timezone": "America/Toronto",
    "isActive": true
  }
}
```

## Users

### `GET /users`

Response:

```json
{
  "users": [
    {
      "username": "tech1",
      "firstName": "Tech",
      "lastName": "One",
      "email": "tech1@test.com",
      "role": "technician",
      "isActive": true
    }
  ]
}
```

### `POST /users`

Request:

```json
{
  "username": "dispatch-new",
  "password": "password123",
  "firstName": "Dispatch",
  "lastName": "New",
  "email": "dispatch-new@test.com",
  "role": "dispatcher",
  "isActive": true
}
```

### `GET /users/:username`

Returns the matching user.

### `PATCH /users/:username`

Allowed fields:

- `firstName`
- `lastName`
- `password`
- `email`
- `role`
- `isActive`

### `DELETE /users/:username`

Response:

```json
{
  "deleted": "tech2"
}
```

## Work Orders

### `GET /work-orders`

Current behavior:

- requires login
- returns all work orders ordered by newest first
- query parameters do not currently filter the result

Response:

```json
{
  "workOrders": [
    {
      "id": 1,
      "title": "Boiler pressure issue",
      "status": "open",
      "priority": "urgent",
      "siteId": 1,
      "siteLabel": "Acme West Plant",
      "accountHandle": "acme-facilities",
      "assignedTo": "tech1",
      "dueAt": "2026-05-01T14:00:00.000Z",
      "createdAt": "2026-04-18T19:00:00.000Z"
    }
  ]
}
```

### `POST /work-orders`

Request:

```json
{
  "siteId": 4,
  "title": "Generator monthly check",
  "description": "Run generator under load for 15 minutes.",
  "status": "open",
  "priority": "normal",
  "openedBy": "dispatcher1",
  "assignedTo": "tech2",
  "dueAt": "2026-05-06T15:00:00.000Z",
  "completedAt": null
}
```

### `GET /work-orders/:id`

Returns full work-order detail.

The current detail response does not include notes or event history.

### `PATCH /work-orders/:id`

Allowed fields:

- `title`
- `description`
- `status`
- `priority`
- `assignedTo`
- `dueAt`
- `completedAt`

Disallowed:

- `siteId`
- `openedBy`

### `DELETE /work-orders/:id`

Response:

```json
{
  "deleted": 3
}
```

## Authorization Status

Current authorization is broadly based on whether a caller is logged in.

Many write routes are only protected by "logged in."

## Compatibility Alias

### `GET /tickets`

Deprecated compatibility alias for `GET /work-orders`.

Response headers:

- `Deprecation: true`
- `Sunset: Wed, 31 Mar 2027 00:00:00 GMT`
- `Link: </work-orders>; rel="successor-version"`

### `GET /tickets/:id`

Deprecated compatibility alias for `GET /work-orders/:id` used by an older internal client.

These endpoints preserve the older `ticket` / `tickets` response keys for one remaining internal client.

New code should use `/work-orders`.
