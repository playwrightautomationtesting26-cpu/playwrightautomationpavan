import {test,expect} from '@playwright/test'

test(' Mouse right click', async({page})=>{

    await page.goto('https://swisnl.github.io/jQuery-contextMenu/')

    const button = await page.locator('')

    // right click action
    await button.click({button: 'right'})

    await page.waitForTimeout(5000)

})