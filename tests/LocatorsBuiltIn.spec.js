import { test, expect } from '@playwright/test'

/*
page.getByAltText()	        To locate an element, usually image, by its text alternative.
page.getByPlaceholder() 	To locate an input by placeholder.
page.getByRole() 	        To locate by explicit and implicit accessibility attributes.
page.getByText() 	        To locate by text content.

page.getByLabel() 	        To locate a form control by associated label's text.
page.getByTitle() 	        To locate an element by its title attribute.
page.getByTestId() 	        To locate an element based on its data-testid attribute (other attributes can be configured).

*/

test('Built In Locators', async ({ page }) => {
    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')


    const logo = await page.getByAltText('company-branding')
    await expect(logo).toBeVisible()

    await page.getByPlaceholder('Username').fill('Admin')
    await page.getByPlaceholder('Password').fill('admin123')

    await page.getByRole('button', { type: 'submit' }).click()

    const Name = await page.locator("//p[@class='oxd-userdropdown-name']").textContent()
    await expect(await page.getByText(Name)).toBeVisible()


    await page.waitForLoadState('networkidle')
})