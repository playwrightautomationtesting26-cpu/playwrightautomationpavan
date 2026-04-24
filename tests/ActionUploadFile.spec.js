import { test, expect } from '@playwright/test'

// https://playwright.dev/docs/input#upload-files
// Not working properly

test.skip('Single file upload', async ({ page }) => {

    await page.goto('https://testautomationpractice.blogspot.com/')

    await page.waitForSelector('#singleFileInput')
    await page.locator('#singleFileInput').setInputFiles('D://PlaywrightAutomation//Personal//Javavscrpt_Playwright_Note.docx')
    await page.waitForTimeout(3000)
    await page.locator("//button[normalize-space()='Upload Single File']").click()
    await expect(await page.locator('#singleFileStatus')).toHaveText('Single file selected: Javavscrpt_Playwright_Note.docx, Size: 86280 bytes, Type: application/vnd.openxmlformats-officedocument.wordprocessingml.document')

    await page.waitForTimeout(5000)

})

test('Multiple files', async ({ page }) => {
    await page.goto('https://testautomationpractice.blogspot.com/')

    await page.waitForSelector('#multipleFilesInput')
    await page.locator('#multipleFilesInput').setInputFiles([
        'D://PlaywrightAutomation//Personal//Javavscrpt_Playwright_Note.docx',
        'D://PlaywrightAutomation//Personal//TopicsName.docx'
    ])
    await page.locator("//button[normalize-space()='Upload Multiple Files']").click()
    await page.waitForTimeout(5000)

    await expect(await page.locator('#multipleFilesStatus br:nth-child(1)')).toHaveText('Javavscrpt_Playwright_Note.docx, Size: 86280 bytes, Type: application/vnd.openxmlformats-officedocument.wordprocessingml.document')
    await expect(await page.locator('#multipleFilesStatus br:nth-child(2)')).toHaveText('TopicsName.docx, Size: 14689 bytes, Type: application/vnd.openxmlformats-officedocument.wordprocessingml.document')

    // await expect(await page.locator("(//p[@id='multipleFilesStatus']//br)[1]")).toHaveText('Javavscrpt_Playwright_Note.docx, Size: 86280 bytes, Type: application/vnd.openxmlformats-officedocument.wordprocessingml.document')
    // await expect(await page.locator("(//p[@id='multipleFilesStatus']//br)[2]")).toHaveText('TopicsName.docx, Size: 14689 bytes, Type: application/vnd.openxmlformats-officedocument.wordprocessingml.document')
    await page.waitForTimeout(4000)

    // Removinf files
    await page.locator('#multipleFilesInput').setInputFiles([])
    //await expect(await page.locator('')).toHaveText(' No Files chosen')
    await page.waitForTimeout(4000)
})