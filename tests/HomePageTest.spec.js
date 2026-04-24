const {test, expect } = require('@playwright/test');

test('Home Page', async({page})=> {


    await page.goto('https://rahulshettyacademy.com/client/#/auth/login');
    const PageTitle = await page.title();
    console.log('Page title is: ' , PageTitle);
    await expect(page).toHaveTitle("Let's Shop");

    const pageURL = await page.url();
    console.log('Page URL is: ', pageURL);
    await expect(page).toHaveURL('https://rahulshettyacademy.com/client/#/auth/login');

    await page.close();






})
