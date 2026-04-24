import { test, expect, chromium } from '@playwright/test'

// https://playwright.dev/docs/pages

test('frames handle', async () => {
    const browser = await chromium.launch()
    const context = await browser.newContext()
    const page = await context.newPage()

    await page.goto('https://ui.vision/demo/webtest/frames/')

    //Total frames
    const allframes = (await page).frames()
    console.log("Total number of frames: ", allframes.length)

    // Approach 1: Using name or URL
    //const frame1= await page.frame('frame name') // if name is present
    // const frame_1 = await page.frame({ url: 'https://ui.vision/demo/webtest/frames/frame_1.html' })
    // await frame_1.fill("input[name='mytext1']", 'Amitava Chakraborty')


    // Approach 2 - Using frame locator
    const inputbox = await page.frameLocator("frame[src='frame_1.html']").locator("input[name='mytext1']")
    inputbox.fill('Amitava Chakraborty')

    await page.waitForTimeout(9000)
    //await page.waitForLoadState('networkidle')

})