import { test, expect } from '@playwright/test';

import loginData from '../datadriven/allswagexcepted.json';


for (let i = 0; i < loginData.testCases.length; i++) {

  test(loginData.testCases[i].testName, async ({ page }) => {

    await page.goto('https://www.saucedemo.com/');

    await page.locator('[data-test="username"]')
      .fill(loginData.testCases[i].username);

    await page.locator('[data-test="password"]')
      .fill(loginData.testCases[i].password);

    await page.locator('[data-test="login-button"]').click();


    if (loginData.testCases[i].expected === 'success') {

      await expect(page).toHaveURL(/inventory\.html/);

      await expect(page.locator('.title'))
        .toHaveText('Products');

    } else {

      await expect(page.locator('[data-test="error"]'))
        .toContainText(loginData.testCases[i].expected);

    }

  });

}
