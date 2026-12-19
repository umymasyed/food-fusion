# Food Fusion — Advanced workspace

Eight independently runnable Next.js App Router / TypeScript applications in an npm + Turborepo monorepo. The Cashier/POS is the first implemented demo. Other role screens are explicit, signed-in navigation scaffolds. This is a development baseline, **not a production POS or complete SaaS**.

## Start on Windows (Git Bash)

Extract this ZIP, open the inner `food-fusion` folder (the one containing this README, root package.json and package-lock.json), then run:

```bash
npm ci
npm run dev:cashier
```

Use Node.js 24 LTS and npm 11. Open **http://127.0.0.1:3004**. Select Cashier and enter the demo code **1234**. No Docker or database is required for this UI demo. If using PowerShell and scripts are blocked, use `npm.cmd ci` and `npm.cmd run dev:cashier` instead.

| Role | Command | Port |
|---|---|---|
| Super Admin | npm run dev:super-admin | 3001 |
| Admin | npm run dev:admin | 3002 |
| Manager / Captain | npm run dev:manager | 3003 |
| Cashier / POS | npm run dev:cashier | 3004 |
| Kitchen / Chef | npm run dev:kitchen (or dev:chef) | 3005 |
| Waiter / Staff | npm run dev:waiter | 3006 |
| Inventory | npm run dev:inventory | 3007 |
| Customer QR | npm run dev:customer | 3008 |

Each command starts just its app; shared library imports are not additional running servers. The four role chooser options link to local apps; start the corresponding app first. Other role apps are accessed directly at their port. The customer is a public route scaffold (no secure QR session yet).

## Cashier demo

- Role chooser and demo sign-in, collapsible navigation, 18 sample tables across three floors.
- Menu API, cart and table-specific draft, sample customer details, demo KOT, bill review, simulated payment and receipt printing. Totals use integer paise. Records stay in this browser only.
- Schedule create/edit/cancel and order previews, local attendance and customer/invoice screens.
- Sample data only. Clear site data to reset. No real payment, GST compliance, printer integration, kitchen dispatch or persistent server order data.

## Infrastructure / NestJS API

Install Docker Desktop and start it. In Git Bash:

```bash
cp .env.example .env
```

Edit `.env`: choose POSTGRES_PASSWORD and set the matching DATABASE_URL (URL-encode special characters). Then:

```bash
npm run infra:up
set -a
source .env
set +a
npm run db:migrate
npm run dev:api
```

The NestJS starter listens at http://127.0.0.1:4000/v1/health/live; /v1/health/ready checks PostgreSQL connectivity. Migrations create initial tenants and branches tables (not a full business schema). Docker Compose provides persistent Redis 7 and PostgreSQL 16 volumes on loopback. Use `npm run worker` in a second terminal for the BullMQ demo worker. `npm run jobs:smoke` exercises a real delayed job using Redis. Jobs do not yet come from the Cashier UI. No notifications are actually delivered. Stop infrastructure with `npm run infra:down` (volumes retained).

## Quality gates

```bash
npm run check
npx playwright install chromium
npm run test:e2e
npm run api:smoke
```

The check runs dependency boundaries, ESLint, TypeScript, Vitest and production builds. Playwright starts the compiled Cashier and uses a test-only demo session key. Keep port 3004 free. For an independent production build use `npm run build:cashier`, or `npm run build:kitchen` etc. Production staff access fails closed by default; only for a local production demo set FF_DEMO=true and a private FF_SESSION_SECRET of at least 32 characters. Real identity and tenant authorization are future backend work.

CI builds/tests on pushes and pull requests, including PostgreSQL migrations and Redis smoke checks. No automatic production deployment or live credentials are configured.

## Source map

- `apps/`: routes and role-specific modules, providers, hooks, services, stores.
- `packages/`: 12 shared packages, including UI, features, API/auth clients, realtime, offline, config, types, utils and tooling.
- `services/api/`: NestJS health endpoints / PostgreSQL starter. `services/jobs/`: Redis / BullMQ worker and Socket.IO Redis adapter helper. Other service directories reserve backend domain boundaries.
- `tests/`, `scripts/`, `.github/`, `.husky/`, `docs/`, `compose.yaml`: quality, infrastructure and team documentation.

The only image asset is `packages/ui/src/assets/food-pattern.png` used as the shared background. No screenshot, table image, brand sprite or profile image is used. Icons are Lucide; the brand is text. Tailwind v4 is configured across every app; existing shared CSS is retained for cashier visual compatibility, with updated components using Tailwind utility classes.

Read [Architecture](docs/architecture.md), [PDF requirements coverage](docs/requirements-coverage.md), and [runbook](docs/runbooks/local-development.md) for the precise working vs planned status.
