import { test, expect } from '@playwright/test';

test('Check Boxes Assertions', async ({ page }) => {
  await page.goto('https://demo.automationtesting.in/Register.html');
    
  const checkbox1 = page.locator('#checkbox1').first();
    await checkbox1.check();

if (await checkbox1.isVisible() && await checkbox1.isEnabled() && !await checkbox1.isChecked()) {
        await checkbox1.check();
}
await page.pause();
 await page.waitForTimeout(3000);

  
});

test('Expect Assertions', async ({ page }) => {
   await page.goto('https://www.saucedemo.com/');
   const submit=page.locator('#login-button');
   const errormsg=page.locator('//h3[@data-test="error"]');
  // await submit.click();
   const sttsus=await errormsg.isVisible();
    // expect(sttsus).toBeTruthy();
    expect(sttsus).toBeFalsy();
    
 await page.waitForTimeout(3000);

  
});

test.only('Value and Attributes', async ({ page }) => {
   await page.goto('https://www.saucedemo.com/');
   const username=page.locator('#user-name');
   await username.fill('standard_user');
await expect(username).toHaveValue('Krishna');

   const submit=page.locator('#login-button');
    expect(await submit.getAttribute('id')).toBe('login-button');
    expect(await submit.getAttribute('data-test')).toBe('login-button');

 await page.waitForTimeout(3000);

  
});