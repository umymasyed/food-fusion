import { test, expect } from "@playwright/test";
test.beforeEach(async ({ page }) => {
  await page.goto("/roles");
  await page.getByRole("button", { name: "Cashier" }).click();
  await page.getByLabel("Login code").fill("1234");
  await page.getByRole("button", { name: "Continue" }).click();
  await page.waitForURL("**/pos");
});
test("table isolation, refresh, payment and invoice", async ({ page }) => {
  await page.goto("/pos");
  await page.getByText("Paneer tikka", { exact: true }).click();
  await page.locator("select").selectOption("2");
  await expect(
    page.getByText("Select dishes on the POS screen."),
  ).toBeVisible();
  await page.locator("select").selectOption("1");
  await page.reload();
  for (const name of [
    "Send demo KOT",
    "Review bill",
    "Choose payment",
    "Record demo payment",
    "View invoices",
  ])
    await page.getByText(name, { exact: true }).click();
  await expect(page.getByText(/Demo receipt #1/i)).toBeVisible();
  await expect(page.locator("h3")).toContainText("₹250");
});
test("cancel a booking", async ({ page }) => {
  await page.goto("/schedule");
  await page.locator("summary").first().click();
  await page
    .locator("details[open]")
    .getByText("Cancel", { exact: true })
    .click();
  for (const name of ["Yes, Cancel", "Completed"])
    await page.getByText(name, { exact: true }).click();
  await expect(page.getByText("Cancelled", { exact: true })).toBeVisible();
});
