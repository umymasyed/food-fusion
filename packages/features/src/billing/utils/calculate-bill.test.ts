import { expect, it } from "vitest";
import { calculateBill } from "./calculate-bill";
it("taxes the discounted amount in integer paise", () =>
  expect(
    calculateBill([{ pricePaise: 50000, quantity: 2 }], 10000, 500).totalPaise,
  ).toBe(94500));
it("rejects excessive discounts", () =>
  expect(() => calculateBill([], 1)).toThrow());
it("rounds half a paisa once per bill", () =>
  expect(
    calculateBill([{ pricePaise: 10, quantity: 1 }], 0, 500).taxPaise,
  ).toBe(1));
