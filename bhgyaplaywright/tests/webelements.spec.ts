import { test, expect } from '@playwright/test';

test('Radio Buttons', async ({ page }) => {
  await page.goto('https://demo.automationtesting.in/Register.html');
  await page.getByRole('radio', { name: 'Male' }).first().focus();
    await page.getByRole('radio', { name: 'Male' }).first().check();
     await page.waitForTimeout(3000);

   await page.getByRole('radio', { name: 'Female' }).first().check();
  
 await page.waitForTimeout(3000);

  
});

test('Check Boxes', async ({ page }) => {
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

test.only('Drop Down', async ({ page }) => {
  await page.goto('https://demo.automationtesting.in/Register.html');
  
  const year=page.locator('#yearbox');
  await year.focus();
  await year.selectOption({index:5}) //Index 1920
  
  const month=page.getByPlaceholder('Month');
  await month.selectOption('February') //Value
  await expect(month).toHaveValue('February');

  //const allmonths=await month.locator('option').allTextContents();
 const allmonths=await month.locator('option').allInnerTexts();
  
  console.log(allmonths);

  const day=page.locator('#daybox');
  await day.selectOption({label:'15'}) //Label


  await page.waitForTimeout(3000);

  
});