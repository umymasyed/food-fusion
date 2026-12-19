# Architecture

## Runtime boundaries

Independent frontend deployments: eight role apps built from one npm workspace. Turborepo handles package filtering, task graphs and caching. A role-specific frontend is a microfrontend-style workspace, not by itself a backend microservice. The initial backend is a NestJS API plus an independently runnable BullMQ worker. Future backend domains may become independent microservices when isolation, traffic and ownership justify the operational cost.

```mermaid
flowchart TD
  Roles["8 Next.js role apps"] --> Shared["Shared UI and domain packages"]
  Roles -. "future domain requests" .-> API["NestJS API starter"]
  API --> PG["PostgreSQL"]
  API -. "future reminder commands" .-> Redis["Redis / BullMQ"]
  Redis --> Worker["Jobs worker"]
  Redis -. "future realtime gateway" .-> Socket["Socket.IO adapter"]
```

Solid arrows describe existing components or integration. Dotted arrows describe planned wiring. The cashier demo currently uses browser storage and a local Next.js demo menu endpoint. Docker Compose runs PostgreSQL and Redis, not the entire app fleet.

## Monorepo dependencies

| Layer | Workspace |
|---|---|
| Foundations | config, types, utils |
| Presentation | ui (Tailwind tokens/components, shared PNG) |
| I/O | api-client (typed fetch), realtime (Socket.IO helper), offline (Dexie and service worker) |
| Session | auth-client (signed demo JWT and Next.js guard) |
| Domains | features (shared cart, orders, table status, domain interfaces) |
| Tooling | test-utils, eslint-config, tsconfig |

Apps use public package exports, not another app's source. Keep route files thin and feature modules grouped by business capability. The boundary script checks package import direction; ESLint restricts deep imports. Domain persistence is behind the app services or future backend API. Reuse components; do not copy styles into each app.

## Cashier development map

| Concern | Source |
|---|---|
| Role chooser | apps/cashier/src/modules/roles/RolesScreen.tsx |
| App routes | apps/cashier/src/app |
| POS screen | apps/cashier/src/modules/pos/PosScreen.tsx |
| Menu fetching | apps/cashier/src/modules/pos/hooks/useMenu.ts |
| Table/order state | apps/cashier/src/providers/RegisterProvider.tsx |
| Cart logic | packages/features/src/cart |
| Storage | apps/cashier/src/modules/orders/services/storage.ts |
| Schedule | apps/cashier/src/modules/schedule/ScheduleScreen.tsx |
| Common UI | packages/ui/src/components |
| Theme | packages/ui/src/styles/theme.css, style.css |

## Production boundary

The demo JWT is signed and role-/tenant-checked; it uses a known code and local development secret by design. Do not expose the demo to customers. Real OTP, device sessions, logout/revocation, RBAC and tenant/branch database authorization must be implemented before deployment. Customer QR ordering needs short-lived table-scoped tokens, rate limits and anti-fake-order checks. Redis is not the source of truth for invoices or stock. PostgreSQL must hold transactional order, price snapshot, tax, payment and inventory records. Payment providers require verified webhooks and idempotency. The Redis adapter and client helper are not an authenticated live socket service. The network-only Serwist fallback and tenant-scoped Dexie queue are building blocks, not functioning offline payment or order replay. Never use browser state as authority for money, stock, identities or permissions.
