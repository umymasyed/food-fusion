# Food Fusion

Use Node 24 and npm 11. Run `npm ci` in the root, then `npm run dev:cashier`. Open http://127.0.0.1:3003/roles. Run each app in a separate terminal.

|Command|Port|Routes|
|---|---|---|
|npm run dev:super-admin|3000|dashboard restaurants subscriptions plans payments modules branch-requests analytics settings|
|npm run dev:admin|3001|dashboard branches managers menu categories expenses profit-loss reports branding settings|
|npm run dev:manager|3002|dashboard staff attendance shifts floors tables reservations orders approvals inventory reports|
|npm run dev:cashier|3003|roles schedule pos tables orders customers billing payments invoices attendance|
|npm run dev:chef|3004|dashboard orders preparing ready delayed stations history attendance|
|npm run dev:waiter|3005|dashboard assigned-tables orders ready-orders service-requests pending-bills attendance|
|npm run dev:inventory|3006|dashboard raw-materials stock recipes suppliers purchase-orders grn wastage stock-transfer alerts attendance|
|npm run dev:customer|3007|menu cart checkout orders tracking service payment feedback|

## Cashier walkthrough
Select a table, add dishes, send a demo KOT, review billing and record a simulated settlement. Invoices can be printed. Browser storage is local to this origin. Use sample data only. Clear site data to reset. No real payments, tax invoices, authentication or cross-device sync.

## Development
Apps use App Router. Edit apps/cashier/src/features/pos/PosScreen.tsx for the POS and apps/cashier/src/features/orders/model/menu.ts for prices. Shared styles live in packages/ui. The other seven apps are route scaffolds with navigation only. Backend directories are reserved. Run npm run typecheck and npm run build to check all workspaces. Run npm run build -w cashier for one app.


## Shared theme
Start with npm run dev:cashier and visit http://127.0.0.1:3003/roles. Cashier opens /pos. Start waiter, manager or chef separately to use Staff, Captain or Chef links. Role links are shortcuts only, without authentication.
- packages/ui/src/assets/food-pattern.png is the shared transparent PNG. Only the page background uses this image. Icons are Lucide components.
- packages/ui/src/style.css includes Poppins and the theme tokens. All apps import it in their root layout.
- packages/ui/src/Shell.tsx exports Brand and AppShell. Edit each app's Navigation.tsx for its routes.
- packages/ui/src/components contains Toolbar, BookingCard, TableCard and ConfirmDialog.
- Cashier /tables selects one of 18 demo tables across three floors. /schedule stores bookings locally. Cancelled records remain in Completed. Scheduling is independent of the POS cart.

## Checks
Run `npm run check` for TypeScript, unit tests and all eight builds. Then run `npx playwright install chromium` once and `npm run test:e2e` with port 3003 free. The tests start the built cashier server. GitHub Actions runs these checks on pushes and pull requests. No deployment is configured.

Read [architecture](docs/architecture.md) before adding features. Keep demo records separate from real customer data.
