import { test, expect, webkit } from "@playwright/test"

//https://playwright.dev/docs/test-annotations

test('Test 1', async ({ page }) => {
    console.log('This is Test 1...........')
})

test.skip('Test 2', async ({ page }) => {
    console.log('This is Test 2............')
})

test('Test 3', async ({ page, browserName }) => {
    console.log('This is Test 3............')
    if (browserName == 'chromium') {
        test.skip()
    }
})

test('Test 4', async ({ page }) => {
    test.fixme()
    console.log('This is Test 4............')
})

test('Test 5', async ({ page }) => {
    test.fail() // Expectation res
    console.log('This is Test 5............')
    expect(1).toBe(2) // Actual res
})
// If both Expectation res & Actual res is failed then test passed
// Use for Negative scenario test


test('Test 6', async ({ page }) => {
    //test.slow()
    test.setTimeout(5000)
    await page.goto('https://demoblaze.com/')
    console.log('This is Test 6............')

})