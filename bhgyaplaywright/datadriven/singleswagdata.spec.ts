import { test, expect } from '@playwright/test';
import loginData from '../datadriven/validswag.json';

test('Valid login - SauceDemo', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');

  await page.locator('[data-test="username"]').fill(loginData.validusername);
  await page.locator('[data-test="password"]').fill(loginData.validpassword);

  await page.locator('[data-test="login-button"]').click();

  await expect(page).toHaveURL(/inventory\.html/);
  await expect(page.locator('.title')).toHaveText('Products');
});
