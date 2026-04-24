import { test, expect } from '@playwright/test'
// https://playwright.dev/docs/api/class-keyboard

test('Keyboard action ', async ({ page }) => {

    await page.goto('https://gotranscript.com/text-compare')

    await page.locator("//textarea[@placeholder='Paste one version of the text here.']").fill('Welcome to automation')

    // Ctrl + A  -- Select the text
    await page.keyboard.press('Control+A')

    // Ctrl + C -- Copy the text
    await page.keyboard.press('Control+C')

    // Tab
    await page.keyboard.down('Tab')
    await page.keyboard.up('Tab')

    // Ctrl + V
    await page.keyboard.press('Control+V')

    await page.waitForTimeout(9000)

})