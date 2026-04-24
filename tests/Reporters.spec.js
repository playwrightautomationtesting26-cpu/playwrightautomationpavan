import {test, expect} from '@playwright/test'


test('Test 1', async({page})=>{
    await page.goto('https://demoblaze.com/index.html')
    await expect(page).toHaveTitle('STORE')
    await page.waitForTimeout(5000)
})

test('Test 2', async({page})=>{
    await page.goto('https://testautomationpractice.blogspot.com/')
    await expect(page).toHaveTitle('Automation Testing Practice')
    await page.waitForTimeout(5000)
})

test('Test 3', async({page})=>{
    await page.goto('https://demo.nopcommerce.com/')
    await expect(page).toHaveTitle('nopCommerce demo store. Home page title')
    await page.waitForTimeout(5000)
})