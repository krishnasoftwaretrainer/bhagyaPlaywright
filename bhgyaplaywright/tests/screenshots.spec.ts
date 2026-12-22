import {test, expect} from '@playwright/test';

test('Visible Page', async ({page}) => {
 await page.goto('https://demo.automationtesting.in/Register.html');
//await page.goto('https://playwright.dev/');

await page.waitForTimeout(2000);

await page.screenshot({path: 'screenshots/screenshot2.png'});
await page.waitForTimeout(2000);

});

test('Screenshot with Timestamp', async ({page}) => {
 await page.goto('https://demo.automationtesting.in/Register.html');
//await page.goto('https://playwright.dev/');

await page.waitForTimeout(2000);

await page.screenshot({path: 'screenshots/screen_' + Date.now() + '.png'});
await page.waitForTimeout(2000);

});

test('Screenshot with FullPage', async ({page}) => {
 await page.goto('https://demo.automationtesting.in/Register.html');
//await page.goto('https://playwright.dev/');

await page.waitForTimeout(2000);

await page.screenshot({path: 'screenshots/screen_' + Date.now() + '.png', fullPage: true});
await page.waitForTimeout(2000);

});

test.only('Screenshot with Specific Element', async ({page}) => {
 await page.goto('https://demo.automationtesting.in/Register.html');
//await page.goto('https://playwright.dev/');
const submit=page.getByRole('button',{name:'Submit'})

await page.waitForTimeout(2000);

await submit.screenshot({path: 'screenshots/screen_' + Date.now() + '.png'});
await page.waitForTimeout(2000);

});