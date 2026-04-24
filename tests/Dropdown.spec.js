import { test, expect } from '@playwright/test'
/*
        Need to rechak again -- Not working properly
*/
//https://playwright.dev/docs/input

test('Drop down', async ({ page }) => {
    await page.goto("https://testautomationpractice.blogspot.com/")

    //Multiple way to select option from the Dropdown
    //await page.selectOption('#country', 'India')
    // await page.locator('#country').selectOption({ label: 'India' })
    // await page.locator('#country').selectOption({ value: 'uk' })
    // await page.locator('#country').selectOption('India')


    //Assertions
    // 1) check number of options in Dropdown - Approach 1
    // const options = await page.locator('#country option') 
    // await expect(options).toHaveCount()

    // 2) check number of options in Dropdown - Approach 2
    // const options = await page.$$('#country option') 
    // console.log('Number of options: ' , options.length)
    // await expect(options.length).toBe(10)


    // 3) check presence of value in Dropdown -Approach 1
    // const content = await page.locator('#country').textContent()
    // console.log('Content ' , content)
    // await expect(content.includes('India')).toBeTruthy()

    // 4) check presence of value in Dropdown -Approach 2
    // const options = await page.$$('#country')
    // let status = false;
    // for(const optionValue of options){
    //     console.log(await optionValue.textContent())
    //     let value = await optionValue.textContent()
    //     if(value.includes('India')){
    //         status = true
    //         break
    //     }
    //     expect(status).toBeTruthy()
    // }



    // 5) Select option from Dropdown using loop
    //const options = await page.$$('#country');
    const options = await page.$$('#country');
    for (const optionValue of options) {
        //console.log(await optionValue.textContent());
        let val = await optionValue.textContent();
        if (val.includes('India')) {
            //await page.locator('#country option').selectOption({value: val});
            await page.selectOption('#country option', val)
            break
        }
    }
    await page.waitForTimeout(5000)
    await page.waitForLoadState('networkidle')
})