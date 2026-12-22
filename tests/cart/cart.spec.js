const {test, expect} = require('../../fixtures/fixtures')

//const { LoginPage } = require('../../pages/LoginPage')
//const { CartPage } = require('../../pages/CartPage')
const { testData } = require('../../test-data/testData')

/*let loginPage
let cartPage

test.beforeEach(async ({ page }) => {

    loginPage = new LoginPage(page)
    cartPage = new CartPage(page)

    await loginPage.openLoginPage()
    await loginPage.login('standard_user', 'secret_sauce')

})*/
//loggedIn fixture will handle login and cartPage will provide the cartpage object

test('TC_CART_001 - Add single product to cart', async({ page, loggedIn, cartPage }) => {

    await cartPage.addProductToCart('Sauce Labs Backpack')

    await expect(page.locator('.shopping_cart_badge')).toHaveText('1')
    //await page.waitForTimeout(3000)

    await cartPage.openCart()

    const productPresent = await cartPage.isProductInCart('Sauce Labs Backpack')
    expect(productPresent).toBeTruthy()

})

test('TC_CART_002 - Adding multiple products to cart', async({ page, loggedIn, cartPage }) => {

    await cartPage.addProductToCart('Sauce Labs Backpack')
    await cartPage.addProductToCart('Sauce Labs Bike Light')
    await cartPage.addProductToCart('Sauce Labs Bolt T-Shirt')

    await expect(page.locator('.shopping_cart_badge')).toHaveText('3')
    //await page.waitForTimeout(3000)

    await cartPage.openCart()

    await expect(page.locator('.cart_item')).toHaveCount(3)
    //await page.waitForTimeout(3000)

})

test('TC_CART_003 - Verify cart badge count', async({ page, loggedIn, cartPage }) => {

    await cartPage.addProductToCart('Sauce Labs Backpack')
    await expect(page.locator('.shopping_cart_badge')).toHaveText('1')
    //await page.waitForTimeout(1000)

    await cartPage.addProductToCart('Sauce Labs Bike Light')
    await expect(page.locator('.shopping_cart_badge')).toHaveText('2')
    //await page.waitForTimeout(1000)

    await cartPage.addProductToCart('Sauce Labs Bolt T-Shirt')
    await expect(page.locator('.shopping_cart_badge')).toHaveText('3')
    //await page.waitForTimeout(3000)

})

test('TC_CART_004 - Verify products displayed in cart', async({ page, loggedIn, cartPage }) => {

    await cartPage.addProductToCart('Sauce Labs Backpack')
    await cartPage.addProductToCart('Sauce Labs Bike Light')
    //await page.waitForTimeout(1000)

    await cartPage.openCart()

    const actualProductNames = await cartPage.getCartProductNames()

    const expectedProductNames = [
        'Sauce Labs Backpack',
        'Sauce Labs Bike Light'
    ]

    expect(actualProductNames).toEqual(expectedProductNames)

})

test('TC_CART_005 - Remove products from Products page', async({ page, loggedIn, cartPage }) => {

    await cartPage.addProductToCart('Sauce Labs Backpack')
    await expect(page.locator('.shopping_cart_badge')).toHaveText('1')
    //await page.waitForTimeout(1000)

    await cartPage.removeProductFromProductsPage('Sauce Labs Backpack')
    await expect(page.locator('.shopping_cart_badge')).toHaveCount(0)
    //await page.waitForTimeout(3000)

})

test('TC_CART_006 - Remove products from Cart page', async({ page, loggedIn, cartPage }) => {

    await cartPage.addProductToCart('Sauce Labs Backpack')
    //await page.waitForTimeout(1000)

    await cartPage.addProductToCart('Sauce Labs Bike Light')
    //await page.waitForTimeout(3000)

    await cartPage.openCart()

    await expect(page.locator('.cart_item')).toHaveCount(2)

    await cartPage.removeProductFromCart('Sauce Labs Backpack')

    await expect(page.locator('.cart_item')).toHaveCount(1)

    const actualProductNames = await cartPage.getCartProductNames()

    expect(actualProductNames).toEqual(['Sauce Labs Bike Light'])

    //await page.waitForTimeout(2000)

})

test('TC_CART_007 - Verify empty shopping cart', async({ page, loggedIn, cartPage }) => {

    await cartPage.addProductToCart('Sauce Labs Backpack')
    //await page.waitForTimeout(1000)

    await cartPage.addProductToCart('Sauce Labs Bike Light')
    //await page.waitForTimeout(3000)

    await cartPage.openCart()

    await expect(page.locator('.cart_item')).toHaveCount(2);

    await cartPage.removeProductFromCart('Sauce Labs Backpack')
    //await page.waitForTimeout(1000)
    await cartPage.removeProductFromCart('Sauce Labs Bike Light')
    //await page.waitForTimeout(1000)

    await expect(page.locator('.cart_item')).toHaveCount(0)
    await expect(page.locator('.shopping_cart_badge')).toHaveCount(0)
    //await page.waitForTimeout(2000)

})

test('TC_CART_008 - Verify cart item quantity', async({ page, loggedIn, cartPage }) => {

    await cartPage.addProductToCart('Sauce Labs Backpack')
    //await page.waitForTimeout(2000)

    await cartPage.openCart()
    
    const actualQuantity  = await cartPage.getCartQuantities()

    expect(actualQuantity).toEqual(['1'])
    //await page.waitForTimeout(2000)

})

test('TC_CART_009 - Verify continue shopping functionality', async({ page, loggedIn, cartPage }) => {

    await cartPage.addProductToCart('Sauce Labs Backpack')
    //await page.waitForTimeout(2000)

    await cartPage.openCart()
    await expect(page).toHaveURL('https://www.saucedemo.com/cart.html')
    //await page.waitForTimeout(2000)

    await cartPage.continueShopping()
    await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html')
    await expect(page.locator('.title')).toHaveText('Products')

})

test('TC_CART_010 - Verify cart data persistence during navigation', async({ page, loggedIn, cartPage }) => {

    await cartPage.addProductToCart('Sauce Labs Backpack')
    await cartPage.addProductToCart('Sauce Labs Bike Light')
    //await page.waitForTimeout(2000)

    await cartPage.openCart()
    await expect(page.locator('.cart_item')).toHaveCount(2)
    const firstCartProducts = await cartPage.getCartProductNames()
    expect(firstCartProducts).toEqual(['Sauce Labs Backpack', 'Sauce Labs Bike Light'])
    //await page.waitForTimeout(2000)

    await cartPage.continueShopping()
    await expect(page.locator('.shopping_cart_badge')).toHaveText('2')
    //await page.waitForTimeout(2000)

    await cartPage.openCart()
    await expect(page.locator('.cart_item')).toHaveCount(2)
    const secondCartProducts = await cartPage.getCartProductNames()

    expect(firstCartProducts).toEqual(secondCartProducts)
    //await page.waitForTimeout(2000)

})

/*test('TC_CART_001 - Add single product to cart', async({ page }) => {

    await page.goto('https://www.saucedemo.com/')
    await page.locator("//input[@id='user-name']").fill('standard_user')
    await page.locator("//input[@id='password']").fill('secret_sauce')
    await page.waitForTimeout(5000)
    await page.locator("//input[@id='login-button']").click()
    await page.waitForTimeout(5000)

    const backPack = page.locator('.inventory_item').filter({hasText: 'Sauce Labs Backpack'})
    await backPack.locator('button').click()
    await expect(backPack.locator('button')).toHaveText('Remove')
    await expect(page.locator('.shopping_cart_badge')).toHaveText('1')

    await page.waitForTimeout(5000)

})*/

/*test('TC_CART_002 - Adding multiple products to cart', async({ page }) => {

    await page.goto('https://www.saucedemo.com/')
    await page.locator("//input[@id='user-name']").fill('standard_user')
    await page.locator("//input[@id='password']").fill('secret_sauce')
    await page.waitForTimeout(5000)
    await page.locator("//input[@id='login-button']").click()
    await page.waitForTimeout(5000)

    const backPack = page.locator('.inventory_item').filter({hasText: 'Sauce Labs Backpack'})
    await backPack.locator('button').click()
    const bikeLight = page.locator('.inventory_item').filter({hasText: 'Sauce Labs Bike Light'})
    await bikeLight.locator('button').click()
    const onsie = page.locator('.inventory_item').filter({hasText: 'Sauce Labs Onesie'})
    await onsie.locator('button').click()
    await expect(page.locator('.shopping_cart_badge')).toHaveText('3')

    await expect(backPack.locator('button')).toHaveText('Remove')
    await expect(bikeLight.locator('button')).toHaveText('Remove')
    await expect(onsie.locator('button')).toHaveText('Remove')

    await page.waitForTimeout(5000)

})*/

/*test('TC_CART_003 - Verify cart badge count', async({ page }) => {

    await page.goto('https://www.saucedemo.com/')
    await page.locator("//input[@id='user-name']").fill('standard_user')
    await page.locator("//input[@id='password']").fill('secret_sauce')
    await page.waitForTimeout(5000)
    await page.locator("//input[@id='login-button']").click()
    await page.waitForTimeout(5000)

    const backPack = page.locator('.inventory_item').filter({hasText: 'Sauce Labs Backpack'})
    await backPack.locator('button').click()
    const bikeLight = page.locator('.inventory_item').filter({hasText: 'Sauce Labs Bike Light'})
    await bikeLight.locator('button').click()

    await page.waitForTimeout(5000)

    await expect(page.locator('.shopping_cart_badge')).toHaveText('2')

    const onsie = page.locator('.inventory_item').filter({hasText: 'Sauce Labs Onesie'})
    await onsie.locator('button').click()

    await expect(page.locator('.shopping_cart_badge')).toHaveText('3')

    await page.waitForTimeout(5000)

})*/

/*test('TC_CART_004 - Verify products displayed in cart', async({ page }) => {

    await page.goto('https://www.saucedemo.com/')
    await page.locator("//input[@id='user-name']").fill('standard_user')
    await page.locator("//input[@id='password']").fill('secret_sauce')
    await page.waitForTimeout(5000)
    await page.locator("//input[@id='login-button']").click()
    await page.waitForTimeout(5000)

    const backPack = page.locator('.inventory_item').filter({hasText: 'Sauce Labs Backpack'})
    await backPack.locator('button').click()
    const bikeLight = page.locator('.inventory_item').filter({hasText: 'Sauce Labs Bike Light'})
    await bikeLight.locator('button').click()

    await page.waitForTimeout(5000)

    await page.locator('.shopping_cart_link').click()

    await expect(page).toHaveURL('https://www.saucedemo.com/cart.html')
    await expect(page.locator('.cart_item')).toHaveCount(2)

    const actualNames = await page.locator('.inventory_item_name').allTextContents()

    const expectedNames = [
        'Sauce Labs Backpack',
        'Sauce Labs Bike Light'
    ]
    
    expect(actualNames).toEqual(expectedNames)

    const actualPrices = await page.locator('.inventory_item_price').allTextContents()

    const expectedPrices = [
        '$29.99',
        '$9.99'
    ]

    expect(actualPrices).toEqual(expectedPrices)

    await page.waitForTimeout(5000)

})*/

/*test('TC_CART_005 - Remove products from products page', async({ page }) => {

    await page.goto('https://www.saucedemo.com/')
    await page.locator("//input[@id='user-name']").fill('standard_user')
    await page.locator("//input[@id='password']").fill('secret_sauce')
    await page.waitForTimeout(5000)
    await page.locator("//input[@id='login-button']").click()
    await page.waitForTimeout(5000)

    const backPack = page.locator('.inventory_item').filter({hasText: 'Sauce Labs Backpack'})
    await backPack.locator('button').click()
    await page.waitForTimeout(2000)

    await expect(page.locator('.shopping_cart_badge')).toHaveCount(1)

    await backPack.locator('button').click()
    await page.waitForTimeout(2000)

    await expect(page.locator('.shopping_cart_badge')).toHaveCount(0)

    await expect(backPack.locator('button')).toHaveText('Add to cart')

})*/

/*test('TC_CART_006 - Remove products from shopping cart page', async({ page }) => {

    await page.goto('https://www.saucedemo.com/')
    await page.locator("//input[@id='user-name']").fill('standard_user')
    await page.locator("//input[@id='password']").fill('secret_sauce')
    await page.waitForTimeout(5000)
    await page.locator("//input[@id='login-button']").click()
    await page.waitForTimeout(5000)

    const backPack = page.locator('.inventory_item').filter({hasText: 'Sauce Labs Backpack'})
    await backPack.locator('button').click()
    await page.waitForTimeout(2000)

    await expect(page.locator('.shopping_cart_badge')).toHaveCount(1)
    await page.waitForTimeout(2000)

    await page.locator('.shopping_cart_link').click()
    const cartItem = page.locator('.cart_item').filter({hasText: 'Sauce Labs Backpack'})
    await page.waitForTimeout(2000)
    await cartItem.locator('button').click()
    await page.waitForTimeout(2000)


    await expect(page.locator('.cart_item')).toHaveCount(0)
    await expect(page.locator('.ahopping_cart_badge')).toHaveCount(0)

})*/

/*test('TC_CART_007 - Verify empty shopping cart', async({ page }) => {

    await page.goto('https://www.saucedemo.com/')
    await page.locator("//input[@id='user-name']").fill('standard_user')
    await page.locator("//input[@id='password']").fill('secret_sauce')
    await page.waitForTimeout(5000)
    await page.locator("//input[@id='login-button']").click()
    await page.waitForTimeout(5000)

    const backPack = page.locator('.inventory_item').filter({hasText: 'Sauce Labs Backpack'})
    await backPack.locator('button').click()
    await page.waitForTimeout(5000)

    const bikeLight = page.locator('.inventory_item').filter({hasText: 'Sauce Labs Bike Light'})
    await bikeLight.locator('button').click()
    await page.waitForTimeout(5000)

    await page.locator('.shopping_cart_link').click()
    await page.waitForTimeout(5000)

    await page.locator('.cart_item').filter({hasText: 'Sauce Labs Backpack'})
        .locator('button').click()
    await page.locator('.cart_item').filter({hasText: 'Sauce Labs Bike Light'})
        .locator('button').click()
    await page.waitForTimeout(2000)

    await expect(page.locator('.cart_item')).toHaveCount(0)
    await expect(page.locator('.shopping_cart_badge')).toHaveCount(0)

    await expect(page.locator('#continue-shopping')).toBeVisible()
    await expect(page.locator('#checkout')).toBeVisible()

})*/

/*test('TC_CART_008 - Verify cart item quantity', async({ page }) => {

    await page.goto('https://www.saucedemo.com/')
    await page.locator("//input[@id='user-name']").fill('standard_user')
    await page.locator("//input[@id='password']").fill('secret_sauce')
    await page.waitForTimeout(5000)
    await page.locator("//input[@id='login-button']").click()
    await page.waitForTimeout(5000)

    const backPack = page.locator('.inventory_item').filter({hasText: 'Sauce Labs Backpack'})
    await backPack.locator('button').click()
    await page.waitForTimeout(5000)

    await page.locator('.shopping_cart_link').click()

    const cartItem = await page.locator('.cart_item').filter({hasText: 'Sauce Labs Backpack'})
    await expect(cartItem.locator('.cart_quantity')).toHaveText('1')
    await expect(page.locator('.cart_item')).toHaveCount(1)
    await page.waitForTimeout(3000)

})*/

/*test('TC_CART_009 - Verify continue shopping functionality', async({ page }) => {

    await page.goto('https://www.saucedemo.com/')
    await page.locator("//input[@id='user-name']").fill('standard_user')
    await page.locator("//input[@id='password']").fill('secret_sauce')
    await page.waitForTimeout(5000)
    await page.locator("//input[@id='login-button']").click()
    await page.waitForTimeout(5000)

    const backPack = page.locator('.inventory_item').filter({hasText: 'Sauce Labs Backpack'})
    await backPack.locator('button').click()
    await page.waitForTimeout(5000)

    await page.locator('.shopping_cart_link').click()
    await page.waitForTimeout(3000)

    await page.locator('#continue-shopping').click()
    await page.waitForTimeout(2000)

    await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html')
    await expect(page.locator('.title')).toHaveText('Products')
    await expect(page.locator('.shopping_cart_badge')).toHaveCount(1)

    const cartProduct = page.locator('.inventory_item').filter({hasText: 'Sauce Labs Backpack'})
    await expect(cartProduct.locator('button')).toHaveText('Remove')

})*/

/*test('TC_CART_010 - Verify cart data persistence during navigation', async({ page }) => {

    await page.goto('https://www.saucedemo.com/')
    await page.locator("//input[@id='user-name']").fill('standard_user')
    await page.locator("//input[@id='password']").fill('secret_sauce')
    await page.waitForTimeout(5000)
    await page.locator("//input[@id='login-button']").click()
    await page.waitForTimeout(5000)

    const backPack = page.locator('.inventory_item').filter({hasText: 'Sauce Labs Backpack'})
    await backPack.locator('button').click()
    await page.waitForTimeout(5000)

    const bikeLight = page.locator('.inventory_item').filter({hasText: 'Sauce Labs Bike Light'})
    await bikeLight.locator('button').click()
    await page.waitForTimeout(5000)

    await expect(page.locator('.shopping_cart_badge')).toHaveText('2')
    await page.locator('.shopping_cart_link').click()
    await page.waitForTimeout(2000)

    await expect(page.locator('.cart_item')).toHaveCount(2)
    await page.waitForTimeout(2000)
    await page.locator('#continue-shopping').click()
    await page.waitForTimeout(2000)

    await expect(page.locator('.shopping_cart_badge')).toHaveText('2')
    await page.locator('.shopping_cart_link').click()
    await expect(page.locator('.cart_item')).toHaveCount(2)
    await page.waitForTimeout(2000)

    const actualNames = await page.locator('.inventory_item_name').allTextContents()

    const expectedNames = [
        'Sauce Labs Backpack',
        'Sauce Labs Bike Light'
    ]

    expect(actualNames).toEqual(expectedNames)

})*/