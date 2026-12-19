import { registerSchema, type Data } from "@ff/features/orders";
const key = "ff.demo.main.cashier.v2";
export function readRegister() {
  const raw = localStorage.getItem(key);
  return raw === null ? null : registerSchema.parse(JSON.parse(raw));
}
export function writeRegister(data: Data) {
  localStorage.setItem(key, JSON.stringify(registerSchema.parse(data)));
}
