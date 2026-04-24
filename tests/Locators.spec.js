//const {test, expect} = require('@playwright/test')

import { test, expect } from '@playwright/test'


test('Locators ', async ({ page }) => {
    await page.goto('https://rahulshettyacademy.com/client/#/auth/login');

    //Login Test --> 
    //Provide username - CSS
    //await page.locator('#userEmail').fill('amitava18testing@gmail.com')
    await page.fill('#userEmail', 'amitava18testing@gmail.com')
    //await page.type('#userEmail', 'amitava18testing@gmail.com')

    //Provide password - CSS
    await page.fill('#userPassword', 'Amit@2010')

    //click on login button - xPath
    await page.click("//input[@id='login']")

    //verify logout link presence - xPath
    const Sign_Out_Link = await page.locator("//button[normalize-space()='Sign Out']")
    console.log('Text Sign Out: ', await Sign_Out_Link.textContent())
    await expect(Sign_Out_Link).toBeVisible();


})