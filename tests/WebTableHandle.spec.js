import { test, expect, chromium } from '@playwright/test'


test('WebTable handle ', async () => {
    const browser = await chromium.launch()
    const context = await browser.newContext()
    const page = await context.newPage()

    await page.goto('https://testautomationpractice.blogspot.com/')

    const table = await page.locator('#productTable')
    const columns = await table.locator('thead tr th')
    console.log('Number of Columns: ', await columns.count())
    await expect(await columns.count()).toBe(4)

    const rows = await table.locator('tbody tr')
    console.log('Number of Rows: ', await rows.count())
    await expect(await rows.count()).toBe(5)

    //Select check box for Product 4
    // const matchedRow = await rows.filter({
    //     has: page.locator('td'),
    //     hasText: 'Tablet'
    // })
    // await matchedRow.locator('input').check()

    // 3) Select multiple product by re-usable function
    // await selectProduct(rows, page, 'Tablet')
    // await selectProduct(rows, page, 'Laptop')
    // await selectProduct(rows, page, 'Smartwatch')

    // 4) Print all the product details using loop

    // for (let i = 0; i < await rows.count(); i++) {
    //     const row = await rows.nth(i)
    //     const cell = await row.locator('td')

    //     for (let j = 0; j <= await cell.count() - 1; j++) {
    //         const content = await cell.nth(j).textContent()
    //         console.log(content)
    //     }
    // }

    // 5) Read data from all the pages in the table
   const pages = await page.locator('.pagination li a')
   console.log('Number of pages in the Table: ', await pages.count())

   for(let p=0; p<await pages.count(); p++){
    if(p>0){
        await pages.nth(p).click()
    }
    for (let i = 0; i < await rows.count(); i++) {
        const row = await rows.nth(i)
        const cell = await row.locator('td')

        for (let j = 0; j <= await cell.count() - 1; j++) {
            const content = await cell.nth(j).textContent()
            console.log(content)
        }
    }
    await page.waitForTimeout(3000)
   }

    await page.waitForTimeout(5000)

})

async function selectProduct(rows, page, nameOfProduct) {
    const matchedRow = await rows.filter({
        has: page.locator('td'),
        hasText: nameOfProduct
    })
    await matchedRow.locator('input').check()

}