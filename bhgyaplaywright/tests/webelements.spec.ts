import { test, expect } from '@playwright/test';

test('Radio Buttons', async ({ page }) => {
  await page.goto('https://demo.automationtesting.in/Register.html');
  await page.getByRole('radio', { name: 'Male' }).first().focus();
    await page.getByRole('radio', { name: 'Male' }).first().check();
     await page.waitForTimeout(3000);

   await page.getByRole('radio', { name: 'Female' }).first().check();
  
 await page.waitForTimeout(3000);

  
});

test.only('Check Boxes', async ({ page }) => {
  await page.goto('https://demo.automationtesting.in/Register.html');
    await page.locator('#checkbox1').first().check();
     await page.waitForTimeout(3000);
  await page.locator('#checkbox2').first().check();
  await page.waitForTimeout(3000);
  await page.locator('#checkbox3').first().check();
  await page.waitForTimeout(3000);
   await page.locator('#checkbox1').first().uncheck();
  await page.waitForTimeout(3000);
  await page.locator('#checkbox2').first().uncheck();
  await page.waitForTimeout(3000);
  await page.locator('#checkbox3').first().uncheck();
  await page.waitForTimeout(3000);

  
});