import { test, expect } from '@playwright/test'

//https://playwright.dev/docs/input

test('Check Box', async ({ page }) => {
    await page.goto("https://testautomationpractice.blogspot.com/")


    //await page.locator('#monday').check();
    await page.check('#monday');
    await expect(await page.locator("//input[@type='checkbox' and @id='monday']")).toBeChecked()
    await expect(await page.locator("//input[@type='checkbox' and @id='monday']").isChecked()).toBeTruthy();

    // Multiple checkbox
    const checkboxLocator = [
        "//input[@type='checkbox' and @id='tuesday']",
        "//input[@type='checkbox' and @id='saturday']",
        "//input[@type='checkbox' and @id='sunday']"
    ]

    for (const checkbox of checkboxLocator) {
        await page.locator(checkbox).check()
    }

    await page.waitForTimeout(5000)
    // Unselect Multiple checkbox
    for (const checkbox of checkboxLocator) {
        if (await page.locator(checkbox).isChecked()) {
            await page.locator(checkbox).uncheck()
        }
    }

    await page.waitForLoadState('networkidle')
})