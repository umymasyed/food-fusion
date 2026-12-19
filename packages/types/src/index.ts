export type Scope = { tenantId: string; branchId: string };
export type OrderEvent = Scope & { orderId: string; version: number };
export type Line = { pricePaise: number; quantity: number };
