# Local runbook

- Open the extracted folder containing the root package.json; run `npm run` to list scripts. If dev:cashier is missing, you are in the wrong folder.
- Install Node 24 and npm 11; in Git Bash run npm ci then npm run dev:cashier. In PowerShell use npm.cmd rather than changing execution policy.
- Cashier now uses port 3004 following the architecture guide; Chef/Kitchen uses 3005. Stop a conflicting dev server or free the intended port before starting.
- Demo login is 1234. A production-mode build does not enable a demo session unless FF_DEMO and a sufficiently long FF_SESSION_SECRET are explicitly set. Never commit .env.
- Redis/PostgreSQL are optional for the UI. Start Docker Desktop, set .env as described in README, run npm run infra:up. Export .env values into the terminal before launching worker/API or running migrations. Check `docker compose ps` and `docker compose logs redis postgres`.
- No payment provider, external notification credentials, customer data, or real OTP are bundled.
