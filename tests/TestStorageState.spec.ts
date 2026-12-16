import { test, expect } from "@playwright/test";

test("Secure page", async ({ page }) => {
  await page.goto("https://practice.expandtesting.com/secure/");
  await expect(page.locator("//h4[@class='subheader']")).toContainText(
    "Welcome to the Secure Area. When you are done click logout below.",
  );
  await expect(page.getByRole("link", { name: "Logout" })).toBeVisible();
  await page.getByRole("link", { name: "Logout" }).click();
});

test("Secure page 1", async ({ page }) => {
  await page.goto("https://practice.expandtesting.com/secure/");
  await expect(page.locator("//h4[@class='subheader']")).toContainText(
    "Welcome to the Secure Area. When you are done click logout below.",
  );
  await expect(page.getByRole("link", { name: "Logout" })).toBeVisible();
  await page.getByRole("link", { name: "Logout" }).click();
});

test("Secure page 2", async ({ page }) => {
  await page.goto("https://practice.expandtesting.com/secure/");
  await expect(page.locator("//h4[@class='subheader']")).toContainText(
    "Welcome to the Secure Area. When you are done click logout below.",
  );
  await expect(page.getByRole("link", { name: "Logout" })).toBeVisible();
  await page.getByRole("link", { name: "Logout" }).click();
});

