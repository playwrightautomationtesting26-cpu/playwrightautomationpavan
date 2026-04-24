import { test, expect } from '@playwright/test'

test('Drag and Drop', async ({ page }) => {

    await page.goto('https://testautomationpractice.blogspot.com/')

    const dragElement = await page.locator("//div[@id='draggable']")
    const dropElement = await page.locator("//div[@id='droppable']")

    //Approach 1
    await dragElement.hover()
    await page.mouse.down()

    await dropElement.hover()
    await page.mouse.up()

    // Approach 2
    dragElement.dragTo(dropElement)


    await page.waitForTimeout(5000)
})