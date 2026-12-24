import {test, expect,chromium, webkit,firefox} from '@playwright/test';

test('New Tab Page', async ({page, context}) => {

    await page.goto('https://demo.automationtesting.in/Register.html');

    const newPage1 = await context.newPage();
    await newPage1.goto('https://playwright.dev/');

    const newPage2 = await context.newPage();
    await newPage2.goto('https://www.saucedemo.com/');

    await newPage1.waitForTimeout(2000);
    await newPage2.waitForTimeout(2000);
    await page.waitForTimeout(2000);
});

test.only('New Window', async ({page, context}) => {

   await page.goto('https://demo.automationtesting.in/Register.html');

    //New Window-1
    const browser2=await webkit.launch({headless: false});

    const context2=await browser2.newContext();

    const newwindow=await context2.newPage();
    await newwindow.goto('https://playwright.dev/');

    context2.close();
    newwindow.close();

    //New Window-2
    const browser3=await firefox.launch({headless: false});

    const context3=await browser3.newContext();

    const newwindow3=await context3.newPage();
    await newwindow3.goto('https://playwright.dev/');
    context3.close();
    newwindow3.close();

await page.waitForTimeout(2000);
});