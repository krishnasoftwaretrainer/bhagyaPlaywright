import {test, expect} from '@playwright/test';

test('auto scrolling', async ({page}) => {
await page.goto('https://demo.automationtesting.in/Register.html');
await page.waitForTimeout(2000);
await page.goto('https://playwright.dev/');
await page.waitForTimeout(2000);
await page.goto('https://www.saucedemo.com/');
await page.waitForTimeout(2000);
await page.goBack();
await page.waitForTimeout(2000);
await page.goBack();
await page.waitForTimeout(2000);

await page.goForward();
await page.waitForTimeout(2000);

await page.goForward();
await page.waitForTimeout(2000);

await page.reload();  //Refresh the page
//await expect(page).toHaveURL('https://www.saucedemo123.com/');
await page.waitForTimeout(2000);
});