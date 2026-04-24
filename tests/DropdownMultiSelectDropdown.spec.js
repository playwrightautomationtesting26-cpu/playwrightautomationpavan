import { test, expect } from '@playwright/test'

test('Multi Select Dropdown', async ({ page }) => {

    await page.goto('https://testautomationpractice.blogspot.com/')

    // // Select multiple options from multi select dropdown 
    //     await page.selectOption('#colors', ['Red', 'Yellow', 'White'])

    // Assertions 
    // 1) Check number of option in dropdown
    // const options = await page.locator('#colors option')
    // await expect(options).toHaveCount(7)

    // 2) Check number of option in dropdown using JS array
    // const options = await page.$$('#colors option')
    // console.log('Number of options: ', options.length)
    // await expect(options.length).toBe(7)

    // 3) Check presence of value in the dropdown
    const content = await page.locator('#colors').textContent()
    console.log(' Content  ', content)
    await expect(content.includes('Green')).toBeTruthy()
    await expect(content.includes('Greenn')).toBeFalsy()

    await page.waitForTimeout(5000)
    await page.waitForLoadState('networkidle')
})