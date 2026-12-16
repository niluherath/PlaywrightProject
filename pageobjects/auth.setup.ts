import { expect, test as setup } from "@playwright/test";
import { STORAGE_STATE } from "../playwright.config";

setup("authenticate user", async ({ page }) => {
  const user_email = process.env.USER_EMAIL as string;
  const user_pw = process.env.USER_PASSWORD as string;

  await page.goto("https://practice.expandtesting.com/login/");

  console.log("user email:", user_email);

  // 2. Perform the login sequence (Using env variables)
  await page.getByRole("textbox", { name: "Username" }).fill(user_email!);
  await page.getByRole("textbox", { name: "Password" }).fill(user_pw!);
  await page.getByRole("button", { name: "Login" }).click();
  await expect(page).toHaveURL(/\/secure\/$/);
  // 4. Save storage state to disk
  await page.context().storageState({ path: STORAGE_STATE });
});
