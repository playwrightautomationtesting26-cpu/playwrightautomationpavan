import { test, expect } from '@playwright/test'

//https://playwright.dev/docs/input

test('Radio button Box', async ({ page }) => {
    await page.goto("https://testautomationpractice.blogspot.com/")


    //await page.locator('#male').check();
    await page.check('#male');
    await expect(await page.locator("//input[@id='male']")).toBeChecked()
    await expect(await page.locator("//input[@id='male']").isChecked()).toBeTruthy();

    await expect(await page.locator("//input[@id='female']").isChecked()).toBeFalsy();
    await page.waitForLoadState('networkidle')
})