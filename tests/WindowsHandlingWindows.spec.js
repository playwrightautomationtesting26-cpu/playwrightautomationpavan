import { test, expect, chromium } from '@playwright/test'

// https://playwright.dev/docs/pages

test.skip('Handle Pages / Windows', async () => {
    const browser = await chromium.launch()
    const context = await browser.newContext()

    const page_1 = await context.newPage();
    const page_2 = await context.newPage();

    const allPages = await context.pages();
    console.log('Number of pages created: ', await allPages.length)

    await page_1.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
    await expect(page_1).toHaveTitle('OrangeHRM')

    await page_2.goto('https://www.orangehrm.com/')
    await expect(page_2).toHaveTitle('Human Resources Management Software | HRMS | OrangeHRM')


    await page_1.waitForTimeout(5000)
    await page_1.waitForLoadState('networkidle')

})

test('Handle Multiple Pages / Windows', async () => {
    const browser = await chromium.launch()
    const context = await browser.newContext()
    const page_1 = await context.newPage()


    await page_1.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
    await expect(page_1).toHaveTitle('OrangeHRM')

    const pagePromise = context.waitForEvent('page');
    await page_1.locator("//a[normalize-space()='OrangeHRM, Inc']").click()

    const newPage = await pagePromise;
    await expect(newPage).toHaveTitle('Human Resources Management Software | HRMS | OrangeHRM')


    await page_1.waitForTimeout(9000)
    await newPage.waitForTimeout(9000)
    //await page_1.waitForLoadState('networkidle')

    await browser.close()

})