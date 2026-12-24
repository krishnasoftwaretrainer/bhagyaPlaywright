import {test,expect} from '@playwright/test';

test('single file upload test',async({page})=>{
await page.goto('https://demo.automationtesting.in/FileUpload.html');
const browse=page.locator('#input-4');
browse.setInputFiles("C://Users//HP//OneDrive//Pictures//134375035706531926.jpg");

await page.waitForTimeout(2000);

});

test.only('multiple files upload and remove test',async({page})=>{
await page.goto('https://demo.automationtesting.in/FileUpload.html');
const browse=page.locator('#input-4');
browse.setInputFiles(["C://Users//HP//OneDrive//Pictures//134375035706531926.jpg", "C://Users//HP//OneDrive//Pictures//134356469600071741.jpg"]);
await page.waitForTimeout(2000);
browse.setInputFiles([]);

await page.waitForTimeout(2000);

});
