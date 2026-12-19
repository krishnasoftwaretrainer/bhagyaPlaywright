import { test, expect } from '@playwright/test';

test('valid Login', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');
  await expect(page).toHaveTitle('Swag Labs'); //Hard

  const place=page.getByPlaceholder('Username')
  await expect(place).toBeVisible();
  await place.fill('standard_user');
  //await page.getByRole('textbox', { name: 'Username'}).fill('standard_user');

  const label=page.getByLabel('Password');
  await expect(place).toBeVisible();
  
  await page.getByRole('textbox', { name: 'Password'}).fill('secret_sauce');

    await page.getByRole('button', { name: 'Login'}).click();

    await expect(page).toHaveURL(/inventory.html/);

    const prod1=page.getByText('Products');
    await expect(prod1).toBeVisible();
    
    await page.waitForTimeout(3000);

    //Close Browser


});

test.only('AltText', async ({ page }) => {
  await page.goto('https://www.bing.com/');
  const alttext1=page.getByAltText('© Warfronts');
//  await alttext1.first().click();
await alttext1.nth(0).click();

 await page.waitForTimeout(3000);

  
});