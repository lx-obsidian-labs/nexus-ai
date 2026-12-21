# Testing and Release Plan

## Reproducible checks
```bash
npm ci
npm run lint
npm run build
```

The commands are declared in package.json; no successful run is claimed here. The inspected manifest does not declare an automated test script.

## Required tests
- Unit tests for input schemas, state transitions and utility functions.
- Authentication/session lifecycle and cross-user access tests.
- Supabase RLS tests using multiple test identities.
- AI provider timeout, quota, malformed output and prompt-injection tests.
- Markdown rendering safety and accessibility checks.
- Responsive browser smoke tests and error-state checks.

## Release gate
Record commit SHA, Node version, command outputs, deployment environment and rollback path. Do not claim production readiness until data authorization and privacy behavior are independently tested.
