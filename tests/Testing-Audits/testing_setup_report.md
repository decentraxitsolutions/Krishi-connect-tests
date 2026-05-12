# 🛡️ Production-Grade Testing Architecture

This document outlines the testing strategy and implementation for the **KrishiConnect** platform, ensuring stability, security, and performance.

## 🛠️ Tooling Summary

| Category | Tool | Purpose |
| :--- | :--- | :--- |
| **Unit & Component** | [Vitest](https://vitest.dev/) | Fast, ESM-native test runner for logic and UI components. |
| **E2E Testing** | [Playwright](https://playwright.dev/) | Cross-browser automation for critical user journeys. |
| **Component Library** | [React Testing Library](https://testing-library.com/docs/react-testing-library/intro/) | Testing components from a user's perspective. |
| **API / Server Actions** | Vitest + DB Mocking | Validating business logic in Next.js Server Actions. |
| **Performance** | @next/bundle-analyzer | Monitoring bundle size and dependency impact. |
| **Accessibility** | axe-core (Playwright) | Automated WCAG compliance auditing. |
| **Security** | npm audit | Dependency vulnerability scanning. |

## 📂 Test Structure

```text
tests/
├── unit/           # Business logic and utility functions
├── components/     # React component isolated tests
├── integration/    # Server Actions and API workflow tests
├── e2e/            # Full browser automation (Playwright)
└── utils/          # Testing helpers and custom renderers
```

## 🚀 Quality Gates & Scripts

- `npm run test`: Run all unit and component tests.
- `npm run test:coverage`: Generate code coverage reports (v8).
- `npm run test:e2e`: Execute cross-browser E2E tests.
- `npm run analyze`: Build the application and open the bundle analyzer.
- `npm run security`: Perform high-level security audits on dependencies.

## 🔒 Security & Performance Policies

1. **SAST Scanning**: Integrated via `npm audit` for immediate vulnerability detection.
2. **Bundle Budgeting**: Monitoring via `withBundleAnalyzer` to prevent performance regressions.
3. **Accessibility Baseline**: E2E tests include automated `axe-core` checks for UI components.

## 🧩 Migration & Compatibility

- **Next.js 16 Ready**: Vitest configuration uses ESM and is optimized for the latest Next.js features.
- **Proxy Integrity**: The existing `proxy.js` (middleware) is preserved and compatible with the testing environment.
- **Clerk Integration**: Global mocks are provided for Clerk authentication to allow seamless testing of protected routes.
