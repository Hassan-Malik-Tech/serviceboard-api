# Contributing

ServiceBoard is meant to be extended incrementally.

## Working Rules

- Keep the existing stack and style.
- Prefer small, reviewable changes.
- Add tests for any new behavior.
- Keep business logic in models or focused middleware.
- Do not rewrite the codebase into a different architecture as part of unrelated feature work.

## Local Workflow

1. Run `npm install`
2. Run `npm run db:setup`
3. Run `npm test`
4. Run `npm run dev`

## Before Opening A Change

- update or add tests
- update docs when response shapes or route behavior change
- keep SQL changes explicit and understandable
- avoid broad refactors unless they are the actual task
