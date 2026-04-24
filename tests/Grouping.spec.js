import { test, expect } from '@playwright/test'

test.beforeAll(async()=>{
    console.log('This is beforeAll hook......')
})

test.afterAll(async()=>{
    console.log('This is afterAll hook......')
})

test.beforeEach(async()=>{
    console.log('This is beforeEach hook......')
})

test.afterEach(async()=>{
    console.log('This is afterEach hook......')
})
// Grouping the test ..........................
test.describe.only('Group 1', () => {
    test('Test 1', async () => {
        console.log('This is Test 1........')
    })

    test('Test 2', async () => {
        console.log('This is Test 2........')
    })
})

test.describe.skip('Group 2', () => {
    test('Test 3', async () => {
        console.log('This is Test 3........')
    })

    test('Test 4', async () => {
        console.log('This is Test 4........')
    })
})

