const {test, expect} = require('../../fixtures/fixtures')

//no need of below imports used fixtures(fixtures.js)
//const { LoginPage } = require('../../pages/LoginPage')
//const { ProductsPage } = require('../../pages/ProductsPage')
const { testData } = require('../../test-data/testData')


test('TC_PDP_001 - Verify product count', async ({ page,loggedIn, productsPage }) => {

    /*const loginPage = new LoginPage(page)
    const productsPage = new ProductsPage(page)

    await loginPage.openLoginPage()
    await loginPage.login('standard_user', 'secret_sauce')*/
    //no need above lines as we used fixtures
    //await page.waitForTimeout(3000)

    await expect(page.locator('.title')).toHaveText('Products')
    const productCount = await productsPage.getProductCount()
    //await page.waitForTimeout(3000)
    expect(productCount).toBe(6)

})

test('TC_PDP_002 - Verify product names', async ({ page,loggedIn, productsPage }) => {

    /*const loginPage = new LoginPage(page)
    const productsPage = new ProductsPage(page)

    await loginPage.openLoginPage()
    await loginPage.login('standard_user', 'secret_sauce')*/
    //await page.waitForTimeout(3000)

    const actualNames = await productsPage.getProductNames()
    const expectedNames = [
        'Sauce Labs Backpack',
        'Sauce Labs Bike Light',
        'Sauce Labs Bolt T-Shirt',
        'Sauce Labs Fleece Jacket',
        'Sauce Labs Onesie',
        'Test.allTheThings() T-Shirt (Red)'
    ]

    expect(actualNames).toEqual(expectedNames)

})

test('TC_PDP_003 - Verify product prices', async ({ page,loggedIn, productsPage }) => {

    /*const loginPage = new LoginPage(page)
    const productsPage = new ProductsPage(page)

    await loginPage.openLoginPage()
    await loginPage.login('standard_user', 'secret_sauce')*/
    //await page.waitForTimeout(3000)

    const actualPrices = await productsPage.getProductPrices()
    const expectedPrices = [
        '$29.99',
        '$9.99',
        '$15.99',
        '$49.99',
        '$7.99',
        '$15.99'
    ]

    expect(actualPrices).toEqual(expectedPrices)

})

test('TC_PDP_004 - Verify product images', async ({ page,loggedIn, productsPage }) => {

    /*const loginPage = new LoginPage(page)
    const productsPage = new ProductsPage(page)

    await loginPage.openLoginPage()
    await loginPage.login('standard_user', 'secret_sauce')*/
    //await page.waitForTimeout(3000)

    const images = await productsPage.getProductImages()
    expect(images.length).toBe(6)

    for (const image of images) {
        expect(image.loaded).toBe(true)
        expect(image.width).toBeGreaterThan(0)
    }

})

test('TC_PDP_005 - Verify product descriptions', async ({ page,loggedIn, productsPage }) => {

    /*const loginPage = new LoginPage(page)
    const productsPage = new ProductsPage(page)

    await loginPage.openLoginPage()
    await loginPage.login('standard_user', 'secret_sauce')*/
    //await page.waitForTimeout(3000)

    const actualDescriptions = await productsPage.getProductDescriptions()
    expect(actualDescriptions.length).toBe(6)

    for(const description of actualDescriptions) {
        expect(description.trim().length).toBeGreaterThan(0)
    }

})

test('TC_PDP_006 - Verify product sorting from A to Z', async ({ page,loggedIn, productsPage }) => {

    /*const loginPage = new LoginPage(page)
    const productsPage = new ProductsPage(page)

    await loginPage.openLoginPage()
    await loginPage.login('standard_user', 'secret_sauce')*/
    //await page.waitForTimeout(3000)

    await productsPage.sortProducts('az')
    const actualNames = await productsPage.getProductNames()
    const expectedNames = [
        'Sauce Labs Backpack',
        'Sauce Labs Bike Light',
        'Sauce Labs Bolt T-Shirt',
        'Sauce Labs Fleece Jacket',
        'Sauce Labs Onesie',
        'Test.allTheThings() T-Shirt (Red)'
    ]

    expect(actualNames).toEqual(expectedNames)
    await page.waitForTimeout(3000)

})

test('TC_PDP_007 - Verify product sorting from Z to A', async ({ page,loggedIn, productsPage }) => {

    /*const loginPage = new LoginPage(page)
    const productsPage = new ProductsPage(page)

    await loginPage.openLoginPage()
    await loginPage.login('standard_user', 'secret_sauce')*/
    //await page.waitForTimeout(3000)

    await productsPage.sortProducts('za')
    const actualNames = await productsPage.getProductNames()
    const expectedNames = [
        'Test.allTheThings() T-Shirt (Red)',
        'Sauce Labs Onesie',
        'Sauce Labs Fleece Jacket',
        'Sauce Labs Bolt T-Shirt',
        'Sauce Labs Bike Light',
        'Sauce Labs Backpack'
    ]

    expect(actualNames).toEqual(expectedNames)
    //await page.waitForTimeout(3000)

})

test('TC_PDP_008 - Verify product sorting from price low to high', async ({ page,loggedIn, productsPage }) => {

    /*const loginPage = new LoginPage(page)
    const productsPage = new ProductsPage(page)

    await loginPage.openLoginPage()
    await loginPage.login('standard_user', 'secret_sauce')*/
    //await page.waitForTimeout(3000)

    await productsPage.sortProducts('lohi')
    const actualPrices = await productsPage.getProductPrices()
    const expectedPrices = [
        '$7.99',
        '$9.99',
        '$15.99',
        '$15.99',
        '$29.99',
        '$49.99'
    ]

    expect(actualPrices).toEqual(expectedPrices)
    //await page.waitForTimeout(3000)

})    

test('TC_PDP_009 - Verify product sorting from price high to low', async ({ page,loggedIn, productsPage }) => {

    /*const loginPage = new LoginPage(page)
    const productsPage = new ProductsPage(page)

    await loginPage.openLoginPage()
    await loginPage.login('standard_user', 'secret_sauce')*/
    //await page.waitForTimeout(3000)

    await productsPage.sortProducts('hilo')
    const actualPrices = await productsPage.getProductPrices()
    const expectedPrices = [
        '$49.99',
        '$29.99',
        '$15.99',
        '$15.99',
        '$9.99',
        '$7.99'
    ]

    expect(actualPrices).toEqual(expectedPrices)
    //await page.waitForTimeout(3000)

})

test('TC_PDP_010 - Verify product details navigation', async ({ page,loggedIn, productsPage }) => {

    /*const loginPage = new LoginPage(page)
    const productsPage = new ProductsPage(page)

    await loginPage.openLoginPage()
    await loginPage.login('standard_user', 'secret_sauce')*/
    //await page.waitForTimeout(3000)
    //no need of timeout as we used slowMo() in playwright.config.js

    //await productsPage.openProduct('Sauce Labs Backpack')
    //instead of entering product name here we use the data stored in testdata.js
    await productsPage.openProduct(testData.products.backpack)
    await expect(page).toHaveURL('https://www.saucedemo.com/inventory-item.html?id=4')
    await expect(page.locator('.inventory_details_name')).toHaveText('Sauce Labs Backpack')
    await expect(page.locator('.inventory_details_price')).toHaveText('$29.99')

    //await page.waitForTimeout(3000)

})    

/*test('TC_PDP_001 - Verify product count', async ({ page }) => {

    await page.goto('https://www.saucedemo.com/')
    await page.locator("//input[@id='user-name']").fill('standard_user')
    await page.locator("//input[@id='password']").fill('secret_sauce')
    await page.waitForTimeout(5000)
    await page.locator("//input[@id='login-button']").click()
    await page.waitForTimeout(5000)

    const products = page.locator('.inventory_item')
    await expect(products).toHaveCount(6)

})*/

/*test('TC_PDP_002 - Verify product names', async ({ page }) => {

    await page.goto('https://www.saucedemo.com/')
    await page.locator("//input[@id='user-name']").fill('standard_user')
    await page.locator("//input[@id='password']").fill('secret_sauce')
    await page.waitForTimeout(5000)
    await page.locator("//input[@id='login-button']").click()
    await page.waitForTimeout(5000)

    const products = page.locator('.inventory_item')
    await expect(products).toHaveCount(6)

    const actualNames = await page.locator('.inventory_item_name').allTextContents()

    const expectedNames = [
        'Sauce Labs Backpack',
        'Sauce Labs Bike Light',
        'Sauce Labs Bolt T-Shirt',
        'Sauce Labs Fleece Jacket',
        'Sauce Labs Onesie',
        'Test.allTheThings() T-Shirt (Red)'
    ]

    expect(actualNames).toEqual(expectedNames)

})*/

/*test('TC_PDP_003 - Verify product prices', async ({ page }) => {

    await page.goto('https://www.saucedemo.com/')
    await page.locator("//input[@id='user-name']").fill('standard_user')
    await page.locator("//input[@id='password']").fill('secret_sauce')
    await page.waitForTimeout(5000)
    await page.locator("//input[@id='login-button']").click()
    await page.waitForTimeout(5000)

    await expect(page.locator('.inventory_list')).toBeVisible()

    const actualPrices = await page.locator('.inventory_item_price').allTextContents()

    const expectedPrices = [
        '$29.99',
        '$9.99',
        '$15.99',
        '$49.99',
        '$7.99',
        '$15.99'
    ]

    expect(actualPrices).toEqual(expectedPrices)
    await page.waitForTimeout(5000)

})*/

/*test('TC_PDP_004 - Verify product images', async ({ page }) => {

    await page.goto('https://www.saucedemo.com/')
    await page.locator("//input[@id='user-name']").fill('standard_user')
    await page.locator("//input[@id='password']").fill('secret_sauce')
    await page.waitForTimeout(5000)
    await page.locator("//input[@id='login-button']").click()
    await page.waitForTimeout(5000)

    const productImages = page.locator('.inventory_item_img img')

    await expect(productImages).toHaveCount(6)

    for(let i = 0; i < 6; i++) {

        const image = productImages.nth(i)
        await expect(image).toBeVisible()

        await expect.poll(async () => {
            return image.evaluate(image => image.complete && image.naturalWidth > 0)
        }).toBe(true)

    }

})*/

/*test('TC_PDP_005 - Verify product descriptions', async ({ page }) => {

    await page.goto('https://www.saucedemo.com/')
    await page.locator("//input[@id='user-name']").fill('standard_user')
    await page.locator("//input[@id='password']").fill('secret_sauce')
    await page.waitForTimeout(5000)
    await page.locator("//input[@id='login-button']").click()
    await page.waitForTimeout(5000)

    const descriptions = page.locator('.inventory_item_desc')

    await expect(descriptions).toHaveCount(6)

    for(let i = 0; i < 6; i++) {

        const description = descriptions.nth(i)
        await expect(description).toBeVisible()

        const descriptionText = await description.textContent()
        expect(descriptionText.trim().length).toBeGreaterThan(0)

    }

})*/

/*test('TC_PDP_006 - Verify product sorting from A to Z', async ({ page }) => {

    await page.goto('https://www.saucedemo.com/')
    await page.locator("//input[@id='user-name']").fill('standard_user')
    await page.locator("//input[@id='password']").fill('secret_sauce')
    await page.waitForTimeout(5000)
    await page.locator("//input[@id='login-button']").click()
    await page.waitForTimeout(5000)

    await page.locator('.product_sort_container').selectOption('az')
    await page.waitForTimeout(5000)

    const actualNames = await page.locator('.inventory_item_name').allTextContents()

    const expectedNames = [
        'Sauce Labs Backpack',
        'Sauce Labs Bike Light',
        'Sauce Labs Bolt T-Shirt',
        'Sauce Labs Fleece Jacket',
        'Sauce Labs Onesie',
        'Test.allTheThings() T-Shirt (Red)'
    ]

    expect(actualNames).toEqual(expectedNames)

})*/

/*test('TC_PDP_007 - Verify product sorting from Z to A', async ({ page }) => {

    await page.goto('https://www.saucedemo.com/')
    await page.locator("//input[@id='user-name']").fill('standard_user')
    await page.locator("//input[@id='password']").fill('secret_sauce')
    await page.waitForTimeout(5000)
    await page.locator("//input[@id='login-button']").click()
    await page.waitForTimeout(5000)

    await page.locator('.product_sort_container').selectOption('za')
    await page.waitForTimeout(5000)


    const actualNames = await page.locator('.inventory_item_name').allTextContents()

    const expectedNames = [
        'Test.allTheThings() T-Shirt (Red)',
        'Sauce Labs Onesie',
        'Sauce Labs Fleece Jacket',
        'Sauce Labs Bolt T-Shirt',
        'Sauce Labs Bike Light',
        'Sauce Labs Backpack',
    ]

    expect(actualNames).toEqual(expectedNames)

})*/

/*test('TC_PDP_008 - Verify product sorting from price low to high', async ({ page }) => {

    await page.goto('https://www.saucedemo.com/')
    await page.locator("//input[@id='user-name']").fill('standard_user')
    await page.locator("//input[@id='password']").fill('secret_sauce')
    await page.waitForTimeout(5000)
    await page.locator("//input[@id='login-button']").click()
    await page.waitForTimeout(5000)

    await page.locator('.product_sort_container').selectOption('lohi')
    await page.waitForTimeout(5000)


    const actualPrices = await page.locator('.inventory_item_price').allTextContents()

    const expectedPrices = [
        '$7.99',
        '$9.99',
        '$15.99',
        '$15.99',
        '$29.99',
        '$49.99'
    ]

    expect(actualPrices).toEqual(expectedPrices)

})*/

/*test('TC_PDP_009 - Verify product sorting from price high to low', async ({ page }) => {

    await page.goto('https://www.saucedemo.com/')
    await page.locator("//input[@id='user-name']").fill('standard_user')
    await page.locator("//input[@id='password']").fill('secret_sauce')
    await page.waitForTimeout(5000)
    await page.locator("//input[@id='login-button']").click()
    await page.waitForTimeout(5000)

    await page.locator('.product_sort_container').selectOption('hilo')
    await page.waitForTimeout(5000)


    const actualPrices = await page.locator('.inventory_item_price').allTextContents()

    const expectedPrices = [
        '$49.99',
        '$29.99',
        '$15.99',
        '$15.99',
        '$9.99',
        '$7.99'
    ]

    expect(actualPrices).toEqual(expectedPrices)

})*/

/*test('TC_PDP_010 - Verify product details navigation', async ({ page }) => {

    await page.goto('https://www.saucedemo.com/')
    await page.locator("//input[@id='user-name']").fill('standard_user')
    await page.locator("//input[@id='password']").fill('secret_sauce')
    await page.waitForTimeout(5000)
    await page.locator("//input[@id='login-button']").click()
    await page.waitForTimeout(5000)

    await page.locator('.inventory_item_name')
        .filter({hasText: 'Sauce Labs Backpack'}).click()
    await page.waitForTimeout(5000)

    await expect(page).toHaveURL('https://www.saucedemo.com/inventory-item.html?id=4')
    
    await expect(page.locator('.inventory_details_name'))
        .toHaveText('Sauce Labs Backpack')

    await expect(page.locator('.inventory_details_price'))
        .toHaveText('$29.99')

    await expect(page.locator('.inventory_details_desc')).toBeVisible()

    await page.waitForTimeout(5000)

})*/