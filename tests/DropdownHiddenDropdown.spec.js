import {test, expect} from '@playwright/test'

//for dubugging on related video in selector hbb
// https://www.google.com/search?q=how+to+use+usb+debugging+in+pc+selector+selectorshub&rlz=1C1ONGR_enIN971IN971&oq=how+to+use+usb+debugging+in+pc+selector+hu&gs_lcrp=EgZjaHJvbWUqCQgBECEYChigATIGCAAQRRg5MgkIARAhGAoYoAEyCQgCECEYChigATIJCAMQIRgKGKABMgkIBBAhGAoYoAEyBwgFECEYnwXSAQkzNzY2OGowajeoAgCwAgA&sourceid=chrome&ie=UTF-8#fpstate=ive&vld=cid:53316998,vid:ypWrpy920ug,st:0

test('Hidden option dropdown', async({page})=>{

await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')

await page.fill("input[placeholder='Username']", 'Admin')
await page.fill("input[placeholder='Password']", 'admin123')
await page.click("button[type='submit']")

await page.click("//span[normalize-space()='PIM']")
await page.waitForTimeout(3000)
await page.click("//div[6]//div[1]//div[2]//div[1]//div[1]//div[2]//i[1]")

await page.waitForTimeout(5000)

const options = await page.$$("//div[@role='listbox']//span")
for(let option of options){
    const jobTitle = await option.textContent()
    //console.log(jobTitle)
    if(jobTitle.includes('QA Engineer')){
        await option.click()
        break
    }
}


//await page.waitForTimeout(5000)
await page.waitForLoadState('networkidle')

})