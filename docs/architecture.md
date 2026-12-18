# Food Fusion frontend architecture

## Cashier
The App Router pages export feature screens. The dashboard layout mounts RegisterProvider once for the active workspace. The provider loads browser data, validates it with Zod and updates the selected table. TicketPanel renders the same order in the POS, orders, billing and payments screens. The role chooser and booking schedule sit outside the dashboard provider.

|Change|Location within apps/cashier/src|
|---|---|
|Route and navigation|app/(dashboard) and components/layout/Navigation.tsx|
|Menu display|features/pos/PosScreen.tsx|
|Dish data and totals|features/orders/model/menu.ts and cart.ts|
|Data shape|features/orders/model/schema.ts|
|Browser persistence|features/orders/services/storage.ts|
|Shared ticket controls|features/orders/components/TicketPanel.tsx|
|Shift and table state|providers/RegisterProvider.tsx|
|Booking flow|features/schedule/ScheduleScreen.tsx|

## Adding a screen
Create a feature screen and export it from its route. Keep display logic local, model rules in pure functions and I/O behind service modules. Add unit coverage for calculations and a Playwright flow for the screen. Move reusable cross-app UI into packages/ui/src/components and export it from the package index. Apps must not import each other's source.

## Boundaries
The shared UI and TypeScript base config are active. Empty package directories and services are reserved. The other seven apps are navigation previews. The cashier demo assumes one tab and uses example whole-rupee prices. Receipts use the current demo menu. Schedule data uses its own storage key.

Before production, implement server-side identity, tenant and branch authorization, immutable price snapshots, tax rules, durable order storage and idempotent payment verification. Replace local register operations with authenticated API commands. The browser must never be the authority for payment or stock. Role shortcuts do not grant access.
