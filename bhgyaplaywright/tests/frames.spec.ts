import {test,expect} from '@playwright/test';

test('Single Frame',async ({page})=>{
    await page.goto('https://demo.automationtesting.in/Frames.html#google_vignette');

    await page.frameLocator('#singleframe').locator('input[type="text"]').fill('Krishna');
    await page.waitForTimeout(3000); 

});

test('Nested Frame',async ({page})=>{
    await page.goto('https://demo.automationtesting.in/Frames.html#google_vignette');

    const iframebtn=page.locator('//a[@href="#Multiple"]');
    await iframebtn.click();

    const outerframe=page.frameLocator('iframe[src="MultipleFrames.html"]');

    const innerframe=outerframe.frameLocator('iframe[src="SingleFrame.html"]');

    await innerframe.locator('input[type="text"]').fill('Krishna');

    await page.waitForTimeout(3000); 

});

test.only('Total Frames',async ({page})=>{
    await page.goto('https://demo.automationtesting.in/Frames.html#google_vignette');

    const frames = page.frames();
    console.log(`Total frames: ${frames.length}`);
});