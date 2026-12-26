import { test } from '@playwright/test';
import { LoginPage } from '../hybrid/hyswagloginpom';
import loginData from '../hybrid/hyswagdata.json';
import dotenv from 'dotenv';

test('Login Scenario', async ({ page }) => {
dotenv.config({ path: './hybrid/.env' });

     await page.goto(process.env.URL!);

  const loginPageInstance = new LoginPage(page);
   
  await loginPageInstance.loginToApplication(loginData.username,loginData.password);

  await page.waitForTimeout(3000);

  
});
