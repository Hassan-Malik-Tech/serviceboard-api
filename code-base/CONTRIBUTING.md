# Contributing

ServiceBoard is maintained incrementally under an explicit inherited-code constraint.

## Before Implementation

- keep maintenance-only changes separate from behavior changes
- record the current behavior, risks, and compatibility constraints
- write a delivery plan before changing behavior

## Working Rules

- Keep CommonJS, Express 4, handwritten `pg` SQL, and JSON Schema validation.
- Prefer small, ticket-sized changes with one clear reason.
- Add tests before or with every behavior change.
- Preserve unaffected response contracts and the frozen `/tickets` compatibility surface.
- Keep HTTP handling in routes, authorization in focused middleware, and data/workflow behavior below the route layer.
- Keep schema bootstrap and migrations synchronized.
- Do not mix broad cleanup with feature or security work.
- Update the API reference and `Unreleased` changelog when behavior changes.

## Local Workflow

```bash
cp .env.example .env
npm ci
npm run db:setup
npm test
```

`npm run db:setup` drops and recreates the local development and test databases.

## Before A Change Is Complete

- run the focused tests while developing
- run the complete suite from a recreated test database
- run coverage and review meaningful branch changes
- update docs for route, response, authorization, migration, or operational changes
- verify `/tickets` characterization tests after shared work-order changes
- explain any dependency advisory or compatibility risk that remains
