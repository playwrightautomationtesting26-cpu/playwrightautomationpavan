import { test, expect } from '@playwright/test'
import { LoginPage } from '../Pages/LoginPage'
import { CartPage } from '../Pages/CartPage'
import{ HomePage } from '../Pages/HomePage'

test('Login Test', async ({ page }) => {

    //LoginPage
    const loginPage = new LoginPage(page)
    await loginPage.gotoLoginPage()
    await loginPage.login('amitava2testing@gmail.com', 'Amit@2010')
    await page.waitForTimeout(3000)

    //HomePage
    const homePage = new HomePage(page)
    await homePage.addProductToCartProduct('Iphone 6 32gb')
    await page.waitForTimeout(3000)
    await homePage.goToCartTab()

    //CartPage
    const cartPage = new CartPage(page)
    await page.waitForTimeout(3000)
    const status = await cartPage.checkProdctInCart('Iphone 6 32gb')
    expect(await status).toBe(true)

    await page.waitForTimeout(3000)

})