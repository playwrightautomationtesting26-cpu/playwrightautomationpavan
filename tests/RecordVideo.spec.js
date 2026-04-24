import { test, expect } from '@playwright/test'

//https://playwright.dev/docs/videos

test('Record video', async ({ page }) => {

    await page.goto('https://demoblaze.com/')
    await page.locator('#login2').click()
    await page.locator('#loginusername').fill('amitava2testing@gmail.com')
    await page.locator('#loginpassword').fill('Amit@2010')
    await page.locator("//button[normalize-space()='Log in']").click()
    await expect(page.locator('#logout2')).toBeVisible();

    await page.waitForTimeout(5000)

})