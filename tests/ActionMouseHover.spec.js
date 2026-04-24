import {test, expect,chromium} from '@playwright/test'

test('Mouse Hover function', async()=>{
    const browser = await chromium.launch()
    const context = await browser.newContext()
    const page = await context.newPage()


    await page.goto('https://demo.opencart.com/')

    const desktops = await page.locator("//a[normalize-space()='Desktops']")
    const macbook = await page.locator("//a[normalize-space()='Mac (1)']")

    //mouse hover
    await desktops.hover()
    await macbook.hover()

    await page.waitForTimeout(9000)
})