import {test,expect} from '@playwright/test';

test('single file upload test',async({page})=>{
await page.goto('https://demo.automationtesting.in/FileDownload.html');

const downloadpromise=page.waitForEvent('download');

const downlodbtn=page.locator('a[href="https://github.com//sakinala/AutomationTesting/raw/master/samplefile.pdf"]');
await downlodbtn.click();

const download=await downloadpromise;

await download.saveAs('C://Users//HP//OneDrive//Desktop//samplefile1.pdf');

await page.waitForTimeout(2000);

});
