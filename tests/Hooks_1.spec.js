import { test, expect, chromium } from '@playwright/test'

test('Home page test', async () => {
    const browser = await chromium.launch()
    const context = await browser.newContext()
    const page = await context.newPage()

    // Login
    await page.goto('https://demoblaze.com/')
    await page.locator('#login2').click()
    await page.locator('#loginusername').fill('amitava2testing@gmail.com')
    await page.locator('#loginpassword').fill('Amit@2010')
    await page.locator("//button[normalize-space()='Log in']").click()

    // Home Page
    const products = await page.$$('.hrefch')
    await expect(products).toHaveLength(9)

    //Logout
    await page.locator('#logout2').click()

    await page.waitForTimeout(5000)

})


test('Add product to cart test', async ({ page }) => {
    // Login
    await page.goto('https://demoblaze.com/')
    await page.locator('#login2').click()
    await page.locator('#loginusername').fill('amitava2testing@gmail.com')
    await page.locator('#loginpassword').fill('Amit@2010')
    await page.locator("//button[normalize-space()='Log in']").click()

    // Add product to cart
    await page.locator("//a[normalize-space()='Samsung galaxy s6']").click()
    await page.locator("//a[normalize-space()='Add to cart']").click()

    page.on('dialog', async dialog => {
        await expect(dialog.message()).toContain('Product added.')
        await dialog.accept()
    })


    //Logout
    await page.locator('#logout2').click()

    await page.waitForTimeout(5000)

})