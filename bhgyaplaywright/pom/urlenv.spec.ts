import { test, expect } from '@playwright/test';
import dotenv from 'dotenv';

// Read .env file
dotenv.config();  //.env in root directory 
//dotenv.config({ path: './DataDrivenFrameWork/.env' });

test('Login Test', async ({ page }) => {

    // Read URL from .env file
    await page.goto(process.env.URL!);

    await page.locator('#user-name').fill('standard_user');
    await page.locator('#password').fill('secret_sauce');
    await page.locator('#login-button').click();
    await page.waitForTimeout(2000);
});