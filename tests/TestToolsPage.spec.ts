import { test, expect } from "@playwright/test";
import { LandingPage } from "../pageobjects/landingPage";
import { HeaderTabs } from "../pageobjects/enums/HeaderTabs";

test("Secure page", async ({ page }) => {
  await page.goto("https://practice.expandtesting.com/secure/");
  await expect(page.locator("//h4[@class='subheader']")).toContainText(
      "Welcome to the Secure Area. When you are done click logout below.",
    );
  await expect(page.getByRole("link", { name: "Logout" })).toBeVisible();
  await page.getByRole("link", { name: "Logout" }).click();

});

test("Tools page", async ({ page }) => {
 // await page.goto("https://practice.expandtesting.com/secure/");
  const landingPage = new LandingPage(page);
  await landingPage.clickHeaderMenu(HeaderTabs.Tools);
  await expect(page).toHaveURL("https://practice.expandtesting.com/#tools");
});