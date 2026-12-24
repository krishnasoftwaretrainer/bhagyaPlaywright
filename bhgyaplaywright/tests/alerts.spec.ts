import {test,expect} from '@playwright/test';

test('Single Frame',async ({page})=>{
    await page.goto('https://demo.automationtesting.in/Frames.html#google_vignette');

    page.on('dialog',async dialog=>{
        console.log(dialog.message());
        await dialog.accept();
    });

    const simpleAlertButton = page.locator('button[onclick="alertbox()"]');
    await simpleAlertButton.click();

    await page.waitForTimeout(3000); 

});

test('Confirmation Alert',async ({page})=>{
    await page.goto('https://demo.automationtesting.in/Alerts.html');

    page.on('dialog',async dialog=>{
        console.log(dialog.message());
        await dialog.dismiss();
    });

    const alertOKCancelBtn=page.locator('//a[@href="#CancelTab"]');
    await alertOKCancelBtn.click();
    const ConfirmAlertButton = page.locator('button[onclick="confirmbox()"]');
    await ConfirmAlertButton.click();

    await page.waitForTimeout(3000); 

});

test.only('Prompt Alert',async ({page})=>{
    await page.goto('https://demo.automationtesting.in/Alerts.html');

    page.on('dialog',async dialog=>{
        console.log(dialog.message());
        await dialog.accept('Krishna');
    });

    const alertwithtextboxBtn=page.locator('//a[@href="#Textbox"]');
    await alertwithtextboxBtn.click();
    const PromptAlertButton = page.locator('button[onclick="promptbox()"]');
    await PromptAlertButton.click();

    await page.waitForTimeout(3000); 

});