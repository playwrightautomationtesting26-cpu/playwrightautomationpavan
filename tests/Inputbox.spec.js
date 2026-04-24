import {test, expect} from '@playwright/test'

//https://playwright.dev/docs/input

test('Handle Input Box', async({page})=>{
    await page.goto("https://testautomationpractice.blogspot.com/")

    await expect(await page.locator("//input[@id='name']")).toBeVisible()
    await expect(await page.locator("//input[@id='name']")).toBeEmpty()
    await expect(await page.locator("//input[@id='name']")).toBeEditable()
    await expect(await page.locator("//input[@id='name']")).toBeEnabled()

   // await page.locator('#name').fill('John')
    await page.fill('#name','John')

    await page.waitForLoadState('networkidle')
})