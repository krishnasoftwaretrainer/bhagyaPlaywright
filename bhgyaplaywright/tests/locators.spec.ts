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

test('AltText', async ({ page }) => {
  await page.goto('https://www.bing.com/');
  const alttext1=page.getByAltText('© Warfronts');
//  await alttext1.first().click();
await alttext1.nth(0).click();

 await page.waitForTimeout(3000);

  
});

test('CSS Selector', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');
  await page.locator('#user-name').fill('standard_user');  //ID
  await page.locator('.input_error.form_input').last().fill('secret_sauce'); //Class 
  
  //await page.locator('[data-test="login-button"]').click(); //Attribute="Value"
  //await page.locator('input[data-test="login-button"]').click(); //tagename[Attribute="Value"]
  // await page.locator('input[data-test*="gin-but"]').click(); //tagename[Attribute* contains="Value"]
  //await page.locator('input[data-test^="login-but"]').click(); //starts with
  await page.locator('input[data-test$="gin-button"]').click(); //starts with
  
  // const loginButton=page.locator('input');
  // console.log(await loginButton.count());
  // loginButton.nth(2).click(); //TagName


 await page.waitForTimeout(3000);

  
});

test('XPath', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');
  
  await page.locator('//input[@id="login-button"]').click();
 await page.waitForTimeout(3000);

  
});

test('fill and type', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');
  //  await page.locator('#user-name').fill('Krishna');  //ID
   await page.locator('#user-name').type('Krishna');  //ID

 await page.waitForTimeout(2000);
 await page.locator('#user-name').clear();
await page.waitForTimeout(2000);
 
  // await page.locator('#user-name').type('standard_user');  //ID
  await page.locator('#user-name').type('standard_user', { delay: 100 });  //ID
 
 await page.waitForTimeout(3000);

  
});

test.only('focus', async ({ page }) => {
  await page.goto('https://demo.automationtesting.in/Register.html');
  await page.getByRole('button', { name: 'Submit' }).focus();
  
 await page.waitForTimeout(3000);

  
});