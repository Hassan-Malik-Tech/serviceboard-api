# Local Runbook

Run commands from the `code-base` directory.

## Prerequisites

- Node.js 20
- PostgreSQL and `psql`
- permission to create local databases
- `curl` for smoke checks

## First Setup

```bash
cp .env.example .env
npm ci
npm run db:setup
npm test
```

`npm run db:setup` is destructive. It drops and recreates the local `serviceboard` and `serviceboard_test` databases and stops on the first SQL error. Never aim these environment variables at shared data.

The helper below performs the same baseline preparation and creates `.env` from the example when missing:

```bash
./scripts/bootstrap.sh
```

## Start And Check The API

Start the server:

```bash
npm run dev
```

From a second terminal:

```bash
./scripts/smoke.sh
```

- `GET /health` verifies that the process is serving requests.
- `GET /ready` verifies that the API can query PostgreSQL.

## Verification Commands

```bash
npm test
npm run test:coverage
npm audit
```

Assess dependency advisories before changing versions. Do not use a forced major upgrade as an automatic fix.

## Troubleshooting

If configuration fails at startup:

- confirm `.env` exists
- confirm `SECRET_KEY` is non-empty
- compare database variables with `.env.example`

If database setup fails:

- verify PostgreSQL is running
- verify the current local role can create and drop databases
- confirm the `psql` client is installed
- rerun `npm run db:setup` from this directory

If tests hang or interfere with one another:

- use the provided in-band test scripts
- confirm no separate process is using `serviceboard_test`
- recreate the test database before retrying
