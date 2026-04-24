import {test, expect} from '@playwright/test'

//https://playwright.dev/docs/screenshots

test.skip('Page screenshot', async({page})=>{
await page.goto('https://demoblaze.com/index.html')
await page.screenshot({path:'D:/PlaywrightAutomationPavan/Screenshots/'+Date.now()+'HomePage.png'})

})

test.skip('Full Page screenshot', async({page})=>{
await page.goto('https://demoblaze.com/index.html')
await page.screenshot({path:'D:/PlaywrightAutomationPavan/Screenshots/'+Date.now()+'FullPage.png', fullPage: true})

})

test('Element screenshot', async({page})=>{
await page.goto('https://demoblaze.com/index.html')
await page.locator("//body/div[@id='contcont']/div[@class='row']/div[@class='col-lg-9']/div[@id='tbodyid']/div[1]").screenshot({path:'D:/PlaywrightAutomationPavan/Screenshots/'+Date.now()+'Samsung_galaxy_s6.png'})

})

