import { test, expect, chromium } from '@playwright/test'

// https://playwright.dev/docs/pages

test('frames handle', async () => {
    const browser = await chromium.launch()
    const context = await browser.newContext()
    const page = await context.newPage()

    await page.goto('https://ui.vision/demo/webtest/frames/')



    // Approach 1: Using name or URL
    const frame_3 = await page.frame({ url: 'https://ui.vision/demo/webtest/frames/frame_3.html' })
   // await frame_3.fill("input[name='mytext3']", 'Amitava')

    const childFrames = await frame_3.childFrames()
    console.log('Number of child frames: ', childFrames.length)
    await childFrames[0].locator("//*[@for ='i6']//div//span[contains(normalize-space(),'Hi')]").click()




    await page.waitForTimeout(9000)


})