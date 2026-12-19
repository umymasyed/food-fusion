export const ports = {
  "super-admin": 3001,
  admin: 3002,
  manager: 3003,
  cashier: 3004,
  kitchen: 3005,
  waiter: 3006,
  inventory: 3007,
  customer: 3008,
} as const;
export type Role = keyof typeof ports;
export const demoTenant = "demo";
export const demoBranch = "main";
