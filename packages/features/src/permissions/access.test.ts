import { it, expect } from "vitest";
import { can } from "./index";
it("separates pricing and settlement", () => {
  expect(can("cashier", "pricing")).toBe(false);
  expect(can("cashier", "settle")).toBe(true);
  expect(can("kitchen", "settle")).toBe(false);
});
