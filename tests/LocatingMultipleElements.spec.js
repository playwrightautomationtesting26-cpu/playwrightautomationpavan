
import { test, expect } from '@playwright/test'
import { link } from 'fs';


test('Locators ', async ({ page }) => {
    await page.goto('https://rahulshettyacademy.com/client/#/auth/login');

    const links = await page.$$('a')
    for (const link of links) {
        const linkText = await link.textContent()
        console.log(linkText)
    }

    await page.fill('#userEmail', 'amitava18testing@gmail.com')
    await page.fill('#userPassword', 'Amit@2010')
    await page.click("//input[@id='login']")

    //Locate all the products displayed on Home page
    await page.waitForSelector("//div[@class='card-body']//h5/b");
    const products = await page.$$("//div[@class='card-body']//h5/b")
    for (const product of products) {
        const ProductName = await product.textContent()
        console.log(ProductName)
    }


})