import { registerSchema, type Data } from "../model/schema";
const key = "ff.cashier.demo.v1";
export function readRegister() {
  const raw = localStorage.getItem(key);
  return raw === null ? null : registerSchema.parse(JSON.parse(raw));
}
export function writeRegister(data: Data) {
  localStorage.setItem(key, JSON.stringify(registerSchema.parse(data)));
}
