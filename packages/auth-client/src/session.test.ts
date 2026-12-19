import { it, expect } from "vitest";
import { issue, allowed } from "./index";
it("rejects wrong tenant, branch and role", async () => {
  process.env.FF_SESSION_SECRET = crypto.randomUUID();
  const token = await issue("cashier");
  expect(await allowed(token, "cashier")).toBe(true);
  expect(await allowed(token, "cashier", "other")).toBe(false);
  expect(await allowed(token, "cashier", "demo", "other")).toBe(false);
  expect(await allowed(token, "manager")).toBe(false);
});
