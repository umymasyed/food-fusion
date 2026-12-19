# Source PDF coverage and implementation status

Architecture compared with the supplied Food-Fusion-Complete-Architecture-Guide and the main Food Fusion English flow document, plus all eight separate role PDFs. The scaffold maps major screens and business domains. A folder, typed contract or visible route does not mean that its business workflow is implemented.

| PDF / domain | Existing implementation or scaffold | Still required |
|---|---|---|
| Complete Architecture Guide | npm workspaces, Turbo, 8 ports (3001–3008), 12 shared packages, role routes/modules, Tailwind v4, React Hook Form, Zod, Zustand, TanStack Query, test tooling, proxy, Serwist/Dexie, Socket.IO, NestJS and Redis foundations | Production integrations, external providers, full API schema and deployment |
| Main Food Fusion English | Cross-role domain packages and matching role boundaries; cashier demo | Connected order → KOT → KDS → waiter → bill → inventory event chain |
| Super Admin | Dashboard, restaurant onboarding, client, plans, subscription, payments, branch requests, revenue, settings, reports, support, audit routes | OTP, white-label provisioning, tenant isolation, automated plan expiry, add-on payments, audit and support |
| Admin | Dashboard, sales/payment reports, branches, managers, menu, expense/purchase, P&L, inventory value, customer history, branding, subscriptions, emergency floor | Real analytics, GST/pricing, multi-branch permissions and reporting |
| Manager | Staff, attendance, roles, shifts, floor/table, reservations, KDS, approvals, stock, wastage, menu availability, reports | Staff auto IDs, QR generation, reservations conflict/no-show, 8-color live monitor, role permissions, approvals and automated report |
| Cashier / POS | Demo login, local attendance, table selection, cart, guest info, demo KOT, simulated payments, print preview/receipt, schedule management; guarded menu API | Verified identity, durable orders, dynamic taxes, actual KOT, split bill, gateway and invoice provider, QR approvals, cross-device updates |
| Chef / KDS | Signed-in dashboard, order queue, station, preparing, ready, delayed, history and KOT routes | Live KOT receipt, timed kitchen preparation, availability and waiter handoff |
| Waiter / Floor Staff | Assigned tables, orders, ready-orders, service requests/history, bills, attendance | Live assignments, service response, served status and bill handoff |
| Inventory / Stock | Materials, stock, recipes, suppliers, PO, GRN, stock-in, transfers, adjustments, alerts, wastage, audit and attendance | Transactional recipe deduction, expiry/batch stock, manager approval, valuation and low-stock events |
| Customer Direct QR | Public menu/cart/checkout/orders/tracking/service/payment/feedback/voice/QR session routes | Signed table QR, secure session, placement/tracking, live request, payment, feedback, anti-fake-order rules |
| Backend / queues | NestJS liveness and DB readiness, PostgreSQL migration starter, Redis/BullMQ delayed reminders (120/30 min), Socket.IO adapter helper | Domain APIs; real schema, idempotent outbox, verified payment, event gateway, reminder delivery and cancellation |
| Testing & delivery | Boundary/lint/typecheck/unit/build pipeline, cashier Playwright, API and queue smoke checks; CI uses Redis/PostgreSQL service containers | CI execution on your GitHub, staging, observability, load/security/tenant testing and CD release approval |

## Roadmap

1. Stabilize cashier demo and replace sample data with backend domain APIs.
2. Implement tenant, branch, OTP, permissions and platform/manager onboarding.
3. Connect order/KOT to kitchen and waiter with authenticated realtime events.
4. Add verified billing/payment, durable ledger and stock deductions.
5. Ship secure customer QR ordering and offline queue/reconciliation.
6. Finish analytics, integrations, observability, CI/CD deployment and production hardening.

Optional guide tools (payment gateway, WhatsApp/SMS, charts, spreadsheet/PDF exports, observability and AI/voice integrations) are intentionally not fabricated or installed without functional usage. Select providers and credentials with the team.
