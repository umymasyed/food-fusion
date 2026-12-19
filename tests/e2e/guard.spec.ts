import { test, expect } from "@playwright/test";
test("private screens require a session", async ({ page }) => {
  await page.goto("/pos");
  await expect(page).toHaveURL(/login$/);
  const r = await page.request.get("/api/menu");
  expect(r.status()).toBe(401);
  await page.getByLabel("Login code").fill("0000");
  await page.getByText("Continue").click();
  await expect(page.getByText("Incorrect demo code")).toBeVisible();
});
