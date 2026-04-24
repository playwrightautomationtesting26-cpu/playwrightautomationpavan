import { test, expect } from '@playwright/test'


// https://playwright.dev/docs/dialogs

test.skip('Alert with OK', async ({ page }) => {

    page.goto('https://testautomationpractice.blogspot.com/')

    //Enabling Dialog window handler
    page.on('dialog', async dialog => {
        await expect(dialog.type()).toContain('alert')
        await expect(dialog.message()).toContain('I am an alert box!')
        await dialog.accept()
    })
    await page.click("(//button[normalize-space()='Simple Alert'])[1]")

    await page.waitForTimeout(5000)
    await page.waitForLoadState('networkidle')

})

test.skip('Confirmation Dialog-Alert with OK and Cancel', async ({ page }) => {

    page.goto('https://testautomationpractice.blogspot.com/')

    //Enabling Dialog window handler
    page.on('dialog', async dialog => {
        await expect(dialog.type()).toContain('confirm')
        await expect(dialog.message()).toContain('Press a button!')
        await dialog.accept()  // Close by using OK button
        //await dialog.dismiss // Close by using Cancel button
    })
    await page.click("(//button[normalize-space()='Confirmation Alert'])[1]")

    await expect(page.locator("//p[@id='demo']")).toHaveText('You pressed OK!')

    await page.waitForTimeout(5000)
    await page.waitForLoadState('networkidle')

})

test('Prompt Dialog', async ({ page }) => {

    page.goto('https://testautomationpractice.blogspot.com/')

    //Enabling Dialog window handler
    page.on('dialog', async dialog => {
        await expect(dialog.type()).toContain('prompt')
        await expect(dialog.message()).toContain('Please enter your name:')
        await expect(dialog.defaultValue()).toContain('Harry Potter')

        await dialog.accept('Amitava') 
       
        
    })
    await page.click("(//button[normalize-space()='Prompt Alert'])[1]")
    await expect(page.locator("//p[@id='demo']")).toHaveText('Hello Amitava! How are you today?')

    await page.waitForTimeout(5000)
    await page.waitForLoadState('networkidle')

})