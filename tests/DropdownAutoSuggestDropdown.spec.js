import {test, expect} from '@playwright/test'

test('Auto Suggest Dropdown', async({page})=>{
    //await page.goto('https://www.redbus.in/')
    await page.goto('https://www.google.com/')

    

    await page.locator('#APjFqb').fill('Kolkata')
    //await page.locator("div[id='jZ2SBf'] div:nth-child(1) span:nth-child(1)")
     await page.waitForSelector("//li[contains(@class,'sbct ')]//div[@class='wM6W7d']//span[1]")

    const searchContent = await page.$$("//li[contains(@class,'sbct ')]//div[@class='wM6W7d']//span[1]")
    for(let content of searchContent){
        const val = await content.textContent()
        //console.log(val)
        if(val.includes('kolkata airport')){
            await content.click()
            break
        }
    }

    await page.waitForTimeout(9000)
    await page.waitForLoadState('networkidle')


})