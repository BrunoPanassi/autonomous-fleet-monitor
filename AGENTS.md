# Agent Instructions

## Project Overview

Autonomous Fleet Monitor is an independent engineering portfolio project focused on industrial fleet monitoring, distributed systems, event-driven architecture, and real-time telemetry.

All vehicles and telemetry data are simulated.

The project does not control real autonomous vehicles or implement safety-critical vehicle control systems.

## Current Technology Stack

- React
- TypeScript
- Vite
- Material UI
- React Router
- TanStack Query
- Mock Service Worker

## Planned Technology Stack

- Python
- FastAPI
- PostgreSQL
- Apache Kafka
- WebSockets
- Docker
- Kubernetes

Do not assume planned technologies have already been implemented.

## Architecture Guidelines

- Follow a feature-based frontend architecture.
- Keep business logic separate from presentation components.
- Keep HTTP communication inside dedicated API modules.
- Use TanStack Query for server state.
- Use React state for local UI state.
- Use custom Hooks to encapsulate reusable React logic.
- Avoid duplicating derived state.
- Avoid premature abstractions and unnecessary dependencies.
- Preserve existing functionality when refactoring.

## React Guidelines

- Follow the Rules of Hooks.
- Keep state updates immutable.
- Keep state updater functions pure.
- Declare effect dependencies correctly.
- Clean up timers, subscriptions, and external connections.
- Do not disable Strict Mode to hide implementation defects.
- Use memoization only when there is a justified benefit.

## TypeScript Guidelines

- Prefer explicit domain types.
- Avoid unnecessary type assertions.
- Do not introduce `any` without justification.
- Treat external API responses as untrusted runtime data.
- Preserve type safety across application boundaries.

## Business Rules

- Vehicles may be operational, idle, under maintenance, or critical.
- Non-operational vehicles must have zero simulated speed.
- Battery levels must remain between 0 and 100.
- Battery levels at or below 10 percent trigger a critical status.
- Temperatures at or above 95 degrees Celsius trigger a critical status.

These thresholds are fictional and must not be interpreted as real industrial safety requirements.

## Agent Workflow

Before implementing changes:

1. Read the relevant project files.
2. Understand the existing implementation.
3. Identify affected components and dependencies.
4. Explain the proposed changes.
5. Request clarification when requirements are ambiguous.

After implementing changes:

1. Review the modified code.
2. Execute the applicable validation commands.
3. Report test and build results accurately.
4. Document known limitations.
5. Summarize the changes.

## Guardrails

- Do not modify unrelated files.
- Do not install dependencies without approval.
- Do not expose credentials or secrets.
- Do not execute destructive Git commands.
- Do not push changes or merge pull requests without authorization.
- Do not disable tests or lint rules to bypass failures.
- Do not claim that unexecuted tests have passed.
- Do not introduce production infrastructure without approval.

## Validation Commands

Run from the frontend directory:

```bash
npm run lint
npm run build
```

## Documentation

- Write code and technical documentation in English.
- Keep the README aligned with implemented functionality.
- Document important architectural decisions.
- Clearly distinguish implemented features from planned features.
- Record assumptions and known limitations.