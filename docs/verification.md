# Verification record

Verified 19 December 2026 on Linux, Node 24.24.0 / npm 11.21.3. ZIP excludes installed packages and generated build outputs: run npm ci before development.

| Check | Result |
|---|---|
| npm ci from root lockfile | Pass (461 packages installed) |
| Import direction and ESLint | Pass |
| TypeScript workspaces | Pass (8 frontend apps and NestJS API) |
| Vitest | 4 files, 9 tests passed |
| Production build | 9 of 9 tasks passed (8 Next.js applications and API) |
| Playwright Chromium | 3 passed: order isolation/refresh/payment/invoice, booking cancellation, private-route and menu API guard |
| NestJS health smoke | Pass: liveness 200 and readiness 503 without DB |
| PostgreSQL integration | Pass: SQL migration applied, rerun skipped, readiness 200 with real local PostgreSQL 19.0 test binary |
| Redis/BullMQ integration | Pass: real local Redis 6.2 delayed reservation job executed |
| Docker Compose Redis 7/PostgreSQL 16 | Configuration supplied; Docker runtime not available locally, not executed |
| GitHub Actions | Workflow supplied; remote run not executed |
| PNG asset | Single image file; only shared page background |

Production deployment, eight complete role business flows, real payments, real auth, connected database order CRUD, authenticated cross-role realtime, offline synchronization and external integrations are not verified or claimed complete. The tests exercise the development baseline and demo, not the final restaurant system.
