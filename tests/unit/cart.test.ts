import { test, expect } from "vitest";
import {
  adjust,
  blank,
  total,
} from "../../apps/cashier/src/features/orders/model/cart";
import { registerSchema } from "../../apps/cashier/src/features/orders/model/schema";
test("calculates totals without changing the initial ticket", () => {
  const original = blank();
  const ticket = adjust(adjust(original, "P01", 1), "B02", 1);
  expect(total(ticket)).toBe(300);
  expect(total(original)).toBe(0);
});
test("prevents negative quantities", () =>
  expect(adjust(blank(), "P01", -1).cart.P01).toBe(0));
test("locks sent tickets", () => {
  const t = { ...blank(), sent: true };
  expect(adjust(t, "P01", 1)).toBe(t);
});
test("rejects invalid table numbers", () =>
  expect(
    registerSchema.safeParse({
      table: 19,
      shift: "",
      tickets: {},
      receipts: [],
    }).success,
  ).toBe(false));
