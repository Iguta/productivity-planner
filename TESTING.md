Testing Strategy

Tools
- Vitest (unit/integration)
- React Testing Library (component behavior)
- jsdom (DOM environment)

Scope and Coverage
- Domain services (unit tests)
  - tasks/service: CRUD, search, prioritize, toggle complete
  - goals/service: create, list by horizon, toggle complete
  - progress/service: summary computations, recommendation logic
- UI smoke (via preview in Phase 6.5)

How to run tests
- npm test

Optional: generate coverage
- You can run: npx vitest run --coverage
  This will produce coverage reports in coverage/.

Test Files
- src/test/tasks.service.test.ts
- src/test/goals.service.test.ts
- src/test/progress.service.test.ts

Notes
- Tests reset localStorage between cases for isolation.
- UI is deliberately thin with logic in services to ease testing and maintainability.