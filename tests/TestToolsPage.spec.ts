import { test, expect } from "@playwright/test";
import { LandingPage } from "../pageobjects/landingPage";
import { HeaderTabs } from "../pageobjects/enums/HeaderTabs";


test("Tools page", async ({ page }) => {
  await page.goto("https://practice.expandtesting.com/");
  const landingPage = new LandingPage(page);
  await landingPage.clickHeaderMenu(HeaderTabs.Tools);
  await expect(page).toHaveURL("https://practice.expandtesting.com/#tools");
});
