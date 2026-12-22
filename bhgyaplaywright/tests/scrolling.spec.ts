import {test, expect} from '@playwright/test';

test('auto scrolling', async ({page}) => {
await page.goto('https://demo.automationtesting.in/Register.html');

const submit=page.getByRole('button',{name:'Submit'})
await submit.click();
await page.waitForTimeout(2000);
});

test('Mouse scrolling', async ({page}) => {
await page.goto('https://demo.automationtesting.in/Register.html');

await page.mouse.wheel(0,500); //Vertical:Up to Down
await page.waitForTimeout(2000);
await page.mouse.wheel(0,-500); //Vertical:Down to up
await page.waitForTimeout(2000);
await page.mouse.wheel(500,0); //Horziantal:Left to Right
await page.waitForTimeout(2000);
await page.mouse.wheel(-500,0); //Vertical:Right to Left
await page.waitForTimeout(2000);
await page.mouse.wheel(500,500); //Vertical:Up to Down
await page.waitForTimeout(3000);
});

test('KeyBoard scrolling', async ({page}) => {
await page.goto('https://demo.automationtesting.in/Register.html');

// await page.keyboard.press('PageDown'); //Vertical:Up to Down
await page.keyboard.press('ArrowDown');
await page.waitForTimeout(2000);
//await page.keyboard.press('PageUp'); //Vertical:Down to up
await page.keyboard.press('ArrowUp');
await page.waitForTimeout(2000);

await page.keyboard.press('ArrowRight'); //Horziantal:Left to Right
await page.waitForTimeout(2000);
await page.keyboard.press('ArrowLeft'); //Vertical:Right to Left
await page.waitForTimeout(2000);

await page.keyboard.press('End'); //Horziantal:Left to Right
await page.waitForTimeout(2000);
await page.keyboard.press('Home'); //Vertical:Right to Left
await page.waitForTimeout(3000);

});

test.only('scrollIntoView', async ({page}) => {
await page.goto('https://demo.automationtesting.in/Register.html');

const submit=page.getByRole('button',{name:'Submit'})
await submit.scrollIntoViewIfNeeded();
await page.waitForTimeout(3000);

});