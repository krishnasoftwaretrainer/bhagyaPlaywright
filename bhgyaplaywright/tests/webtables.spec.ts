import {test,expect} from '@playwright/test';

test('Count header columns',async({page})=>{
await page.goto('https://demoqa.com/webtables');
const headercolumns=page.locator('//table/thead/tr/th');
console.log("Header columns: "+await headercolumns.count());
expect(await headercolumns.count()).toBe(7);
await page.waitForTimeout(2000);

});

test('Count Body Rows and columns',async({page})=>{
await page.goto('https://demoqa.com/webtables');

const bodyrows=page.locator('//table/tbody/tr');
console.log("Body rows: "+await bodyrows.count()); //3

const bodycolumns=page.locator('//table/tbody/tr/td');
console.log("Body all columns: "+await bodycolumns.count()); //21

const bodyrow2columns=page.locator('//table/tbody/tr[2]/td');
console.log("Body row 2 columns: "+await bodyrow2columns.count()); //7

await page.waitForTimeout(2000);

});

test('Print Header all columns',async({page})=>{
await page.goto('https://demoqa.com/webtables');

const headercolumns=page.locator('//table/thead/tr');
// console.log(await headercolumns.allTextContents());

for(let i=0;i<await headercolumns.count();i++){
    console.log(await headercolumns.nth(i).innerText());
       console.log();
}

// const headercolumns1=page.locator('//table/thead/tr/th[4]');
// console.log(await headercolumns1.textContent());

await page.waitForTimeout(2000);

});

//Single Row Specfic Column
//Single Row All Columns
//All Rows All Columns

test('Print Body all rows and columns',async({page})=>{
await page.goto('https://demoqa.com/webtables');    

const bodyrows=page.locator('//table/tbody/tr[2]/td[4]');
console.log(await bodyrows.innerText());
console.log('==============');
const bodyrows1=page.locator('//table/tbody/tr[1]');
console.log(await bodyrows1.innerText());
console.log('==============');
const bodyrows2=page.locator('//table/tbody/tr');
for(let i=0;i<await bodyrows2.count();i++){
    console.log(await bodyrows2.nth(i).innerText());
       console.log();
}

});

test.only('Print Body All Rows and Single Column',async({page})=>{
await page.goto('https://demoqa.com/webtables');    
const bodyrows=page.locator('//table/tbody/tr/td[4]');
for(let i=0;i<await bodyrows.count();i++){
    console.log(await bodyrows.nth(i).innerText());
       console.log();
}
});