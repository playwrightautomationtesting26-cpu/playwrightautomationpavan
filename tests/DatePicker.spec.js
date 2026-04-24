import { test, expect } from '@playwright/test'

test('Date picker ', async ({ page }) => {

    await page.goto('https://testautomationpractice.blogspot.com/')
    
    //await page.fill('#datepicker', '08/29/2025')

    // Date picker
    const year = '2026'
    const month = 'March'
    const date = '29'
    await page.locator('#datepicker').click() // Open the calender
    while(true){
        const currentYearVal = await page.locator(".ui-datepicker-year").textContent()
        const currentMonthVal = await page.locator('.ui-datepicker-month').textContent()

        if(currentYearVal== year && currentMonthVal == month){
            break
        }
        await page.locator('.ui-icon.ui-icon-circle-triangle-e').click() //click on Next 
    }
     const dates = await page.$$('.ui-state-default')
     // Date selection using loop
    //  for(const dt of dates){
    //     if(await dt.textContent()==date)
    //     {
    //         await dt.click()
    //         break
    //     }
    //  }

    //Date selection - without loop

   await page.locator(`//a[@class='ui-state-default'][text()='${date}']`).click()


    await page.waitForTimeout(9000)
    //await page.waitForLoadState('networkidle')

})