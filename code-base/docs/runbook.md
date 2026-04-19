# Runbook

## Common Local Commands

Before starting local development, make sure your `.env` exists and that it
matches the expected local PostgreSQL database names. The app will fail fast if
`SECRET_KEY` is missing.

Install dependencies:

```bash
npm install
```

Create or recreate the development and test databases:

```bash
npm run db:setup
```

Run the test suite:

```bash
npm test
```

Start the API:

```bash
npm run dev
```

Run the smoke script:

```bash
./scripts/smoke.sh
```

## Basic Checks

- `GET /health` verifies the process is serving requests.
- `GET /ready` verifies the API can still reach PostgreSQL.

## Troubleshooting

If requests fail with database connection issues:

- verify PostgreSQL is running
- verify the `serviceboard` and `serviceboard_test` databases exist
- rerun `npm run db:setup`
- confirm your local socket or connection-string settings match the environment

If the app fails immediately on startup:

- confirm your `.env` exists
- confirm `SECRET_KEY` is set to a non-empty value
