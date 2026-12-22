const {test,expect} = require('../../fixtures/fixtures')

//const { LoginPage } = require('../../pages/LoginPage')
//const { CartPage } = require('../../pages/CartPage')
//const { CheckoutPage } = require('../../pages/CheckoutPage')
const { testData } = require('../../test-data/testData')

let loginPage
let cartPage
let checkoutPage

/*test.beforeEach(async ({ page }) => {

    loginPage = new LoginPage(page)
    cartPage = new CartPage(page)
    checkoutPage = new CheckoutPage(page)

    await loginPage.openLoginPage()
    await loginPage.login('standard_user', 'secret_sauce')

})*/

test('TC_CHECKOUT_001 - Navigate to checkout information page', async ({ page,loggedIn, cartPage, checkoutPage }) => {

    await cartPage.addProductToCart('Sauce Labs Backpack')
    //await page.waitForTimeout(2000)

    await cartPage.openCart()
    //await page.waitForTimeout(2000)

    await cartPage.checkout()

    await expect(page).toHaveURL('https://www.saucedemo.com/checkout-step-one.html')
    await expect(page.locator('.title')).toHaveText('Checkout: Your Information')

})

test('TC_CHECKOUT_002 - Checkout with valid customer information', async ({ page,loggedIn, cartPage, checkoutPage }) => {

    await cartPage.addProductToCart('Sauce Labs Backpack')
    //await page.waitForTimeout(2000)

    await cartPage.openCart()
    //await page.waitForTimeout(2000)

    await cartPage.checkout()

    //await checkoutPage.enterCustomerInformation('Surya', 'Teja', '500032') 
    //instead of hardcoding we are using data in testdata.js 

    await checkoutPage.enterCustomerInformation(
        testData.customer.firstName,
        testData.customer.lastName,
        testData.customer.postalCode
    )
    //await page.waitForTimeout(2000)

    await checkoutPage.continueCheckout()

    await expect(page).toHaveURL('https://www.saucedemo.com/checkout-step-two.html')
    //await expect(page.locator('.title')).toHaveText('Checkout: Overview')
    
    const checkoutDisplayed = await checkoutPage.isCheckoutOverviewDisplayed()
    expect(checkoutDisplayed).toBeTruthy()
    //await page.waitForTimeout(2000)

})

test('TC_CHECKOUT_003 - Empty first name validation', async ({ page,loggedIn, cartPage, checkoutPage }) =>{

    await cartPage.addProductToCart('Sauce Labs Backpack')
    await cartPage.openCart()
    //await page.waitForTimeout(2000)
    await cartPage.checkout()
    //await page.waitForTimeout(2000)

    await checkoutPage.enterCustomerInformation('', 'Teja', '500032')

    await checkoutPage.continueCheckout()
    //await page.waitForTimeout(2000)

    await expect(checkoutPage.errorMessage).toHaveText('Error: First Name is required')

})

test('TC_CHECKOUT_004 - Empty last name validation', async ({ page,loggedIn, cartPage, checkoutPage }) =>{

    await cartPage.addProductToCart('Sauce Labs Backpack')
    await cartPage.openCart()
    //await page.waitForTimeout(2000)
    await cartPage.checkout()
    //await page.waitForTimeout(2000)

    await checkoutPage.enterCustomerInformation('Surya', '', '500032')

    await checkoutPage.continueCheckout()
    //await page.waitForTimeout(2000)

    await expect(checkoutPage.errorMessage).toHaveText('Error: Last Name is required')

})

test('TC_CHECKOUT_005 - Empty postal code validation', async ({ page,loggedIn, cartPage, checkoutPage }) =>{

    await cartPage.addProductToCart('Sauce Labs Backpack')
    await cartPage.openCart()
    //await page.waitForTimeout(2000)
    await cartPage.checkout()
    //await page.waitForTimeout(2000)

    await checkoutPage.enterCustomerInformation('Surya', 'Teja', '')

    await checkoutPage.continueCheckout()
    //await page.waitForTimeout(2000)

    await expect(checkoutPage.errorMessage).toHaveText('Error: Postal Code is required')

})

test('TC_CHECKOUT_006 - All fields empty validation', async ({ page,loggedIn, cartPage, checkoutPage }) =>{

    await cartPage.addProductToCart('Sauce Labs Backpack')
    await cartPage.openCart()
    //await page.waitForTimeout(2000)
    await cartPage.checkout()
    //await page.waitForTimeout(2000)

    await checkoutPage.enterCustomerInformation('', '', '')

    await checkoutPage.continueCheckout()
    //await page.waitForTimeout(2000)

    await expect(checkoutPage.errorMessage).toHaveText('Error: First Name is required')

})

test('TC_CHECKOUT_007 - Verify Products on Checkout Overview Page', async ({ page,loggedIn, cartPage, checkoutPage }) => {

    await cartPage.addProductToCart('Sauce Labs Backpack')
    //await page.waitForTimeout(2000)
    await cartPage.addProductToCart('Sauce Labs Bike Light')
    //await page.waitForTimeout(2000)

    await cartPage.openCart()
    //await page.waitForTimeout(2000)

    await expect(page.locator('.cart_item')).toHaveCount(2)
    await cartPage.checkout()

    //await checkoutPage.enterCustomerInformation('Surya', 'Teja', '500032')
    await checkoutPage.enterCustomerInformation(
        testData.customer.firstName,
        testData.customer.lastName,
        testData.customer.postalCode
    )

    await checkoutPage.continueCheckout()

    //await expect(page).toHaveURL(/checkout-step-two.html/)
    await expect(page).toHaveURL('https://www.saucedemo.com/checkout-step-two.html')

    const productNames = await checkoutPage.getProductNames()
    const productPrices = await checkoutPage.getProductPrices()
    const productQuantities = await checkoutPage.getProductQuantities()

    expect(productNames).toEqual(['Sauce Labs Backpack', 'Sauce Labs Bike Light'])

    expect(productPrices).toEqual([ '$29.99', '$9.99'])

    expect(productQuantities).toEqual(['1', '1'])

})

test('TC_CHECKOUT_008 - Verify total item calculation', async ({ page,loggedIn, cartPage, checkoutPage }) => {

    await cartPage.addProductToCart('Sauce Labs Backpack')
    await cartPage.addProductToCart('Sauce Labs Bike Light')
    //await page.waitForTimeout(2000)

    await cartPage.openCart()
    //await page.waitForTimeout(2000)
    await cartPage.checkout()
    //await page.waitForTimeout(2000)

    //await checkoutPage.enterCustomerInformation('Surya', 'Teja', '500032')
    await checkoutPage.enterCustomerInformation(
        testData.customer.firstName,
        testData.customer.lastName,
        testData.customer.postalCode
    )
    //await page.waitForTimeout(2000)
    await checkoutPage.continueCheckout()

    await expect(page).toHaveURL('https://www.saucedemo.com/checkout-step-two.html')

    await expect(checkoutPage.itemTotal).toHaveText('Item total: $39.98')
    //await page.waitForTimeout(2000)

})

test('TC_CHECKOUT_009 - Verify tax and Order total', async ({ page,loggedIn, cartPage, checkoutPage }) => {

    await cartPage.addProductToCart('Sauce Labs Backpack')
    await cartPage.addProductToCart('Sauce labs Bike Light')
    //await page.waitForTimeout(2000)

    await cartPage.openCart()
    //await page.waitForTimeout(2000)
    await cartPage.checkout()
    //await page.waitForTimeout(2000)

    //await checkoutPage.enterCustomerInformation('Surya', 'Teja', '500032')
    await checkoutPage.enterCustomerInformation(
        testData.customer.firstName,
        testData.customer.lastName,
        testData.customer.postalCode
    )
    //await page.waitForTimeout(2000)
    await checkoutPage.continueCheckout()

    await expect(page).toHaveURL('https://www.saucedemo.com/checkout-step-two.html')

    await expect(checkoutPage.itemTotal).toHaveText('Item total: $39.98')
    await expect(checkoutPage.tax).toHaveText('Tax: $3.20')
    await expect(checkoutPage.total).toHaveText('Total: $43.18')
    //await page.waitForTimeout(2000)

})

test('TC_CHECKOUT_010 - Successful order placement', async ({ page,loggedIn, cartPage, checkoutPage }) => { 

    await cartPage.addProductToCart('Sauce Labs backpack')
    await cartPage.addProductToCart('Sauce Labs Bike Light')
    //await page.waitForTimeout(2000)

    await cartPage.openCart()
    //await page.waitForTimeout(2000)
    await cartPage.checkout()
    //await page.waitForTimeout(2000)

    //await checkoutPage.enterCustomerInformation('Surya', 'Teja', '500032')
    await checkoutPage.enterCustomerInformation(
        testData.customer.firstName,
        testData.customer.lastName,
        testData.customer.postalCode
    )
    //await page.waitForTimeout(2000)
    await checkoutPage.continueCheckout()
    //await page.waitForTimeout(2000)
    await checkoutPage.finishOrder()
    //await page.waitForTimeout(2000)

    await expect(page).toHaveURL('https://www.saucedemo.com/checkout-complete.html')
    //await page.waitForTimeout(2000)

})

test('TC_CHECKOUT_011 - Cancel checkout from checkout page', async ({ page,loggedIn, cartPage, checkoutPage }) => { 

    /*const loginPage =  new LoginPage(page)
    const cartPage = new CartPage(page)
    const checkoutPage = new CheckoutPage(page)

    await loginPage.openLoginPage()
    await loginPage.login('standard_user', 'secret_sauce')*/

    await cartPage.addProductToCart('Sauce Labs Backpack')
    await cartPage.addProductToCart('Sauce Labs Bike Light')
    //await page.waitForTimeout(2000)

    await cartPage.openCart()
    //await page.waitForTimeout(2000)
    await cartPage.checkout()
    //await page.waitForTimeout(2000)
    
    await checkoutPage.cancelCheckout()
    //await page.waitForTimeout(2000)

    await expect(page).toHaveURL('https://www.saucedemo.com/cart.html')
    await expect(page.locator('.title')).toHaveText('Your Cart')
    //await page.waitForTimeout(2000)

})

test('TC_CHECKOUT_012 - cancel checkout from overview page', async ({ page,loggedIn, cartPage, checkoutPage }) => { 

    /*const loginPage = new LoginPage(page)
    const cartPage = new CartPage(page)
    const checkoutPage = new CheckoutPage(page)

    await loginPage.openLoginPage()
    await loginPage.login('standard_user', 'secret_sauce')*/

    await cartPage.addProductToCart('Sauce Labs Backpack')
    await cartPage.addProductToCart('Sauce Labs Bike Light')
    //await page.waitForTimeout(2000)

    await cartPage.openCart()
    //await page.waitForTimeout(2000)
    await cartPage.checkout()
    //await page.waitForTimeout(2000)

    //await checkoutPage.enterCustomerInformation('Surya', 'Teja', '500032')
    await checkoutPage.enterCustomerInformation(
        testData.customer.firstName,
        testData.customer.lastName,
        testData.customer.postalCode
    )
    //await page.waitForTimeout(2000)

    await checkoutPage.continueCheckout()
    //await page.waitForTimeout(2000)
    await checkoutPage.cancelCheckout()
    //await page.waitForTimeout(2000)

    await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html')
    await expect(page.locator('.title')).toHaveText('Products')

})

test('TC_CHECKOUT_013 - Verify Cart Cleared After Successful Order', async ({ page,loggedIn, cartPage, checkoutPage }) => {

    /*const loginPage = new LoginPage(page)
    const cartPage = new CartPage(page)
    const checkoutPage = new CheckoutPage(page)

    await loginPage.openLoginPage()
    await loginPage.login('standard_user', 'secret_sauce')*/

    await cartPage.addProductToCart('Sauce Labs Backpack')
    await cartPage.addProductToCart('Sauce Labs Bike Light')
    //await page.waitForTimeout(2000)

    await cartPage.openCart()
    //await page.waitForTimeout(2000)
    await cartPage.checkout()
    //await page.waitForTimeout(2000)

    //await checkoutPage.enterCustomerInformation('Surya', 'Teja', '500032')
    await checkoutPage.enterCustomerInformation(
        testData.customer.firstName,
        testData.customer.lastName,
        testData.customer.postalCode
    )
    //await page.waitForTimeout(2000)

    await checkoutPage.continueCheckout()
    //await page.waitForTimeout(2000)
    await checkoutPage.finishOrder()
    //await page.waitForTimeout(2000)

    await expect(checkoutPage.completeHeader).toHaveText('Thank you for your order!')
    //await page.waitForTimeout(2000)

    await cartPage.openCart()
    await expect(page.locator('.cart_item')).toHaveCount(0)
    await expect(page.locator('.shopping_cart_badge')).toHaveCount(0)
    //await page.waitForTimeout(2000)

 })

/*test('TC_CHECKOUT_001 - Navigate to checkout information page', async ({ page}) => {

    await page.goto('https://www.saucedemo.com/inventory.html')
    await page.locator('//input[@id="user-name"]').fill('standard_user')
    await page.locator('//input[@id="password"]').fill('secret_sauce')
    await page.locator('//input[@id="login-button"]').click()
    await page.waitForTimeout(3000)

    const backPack = page.locator('.inventory_item').filter({hasText: 'Sauce Labs backpack'})
    await backPack.locator('button').click()
    await page.waitForTimeout(2000)

    await page.locator('.shopping_cart_link').click()
    await page.waitForTimeout(2000)
    await page.locator('#checkout').click()

    await expect(page).toHaveURL('https://www.saucedemo.com/checkout-step-one.html')
    await expect(page.locator('.title')).toHaveText('Checkout: Your Information')

    await expect(page.locator('#first-name')).toBeVisible()
    await expect(page.locator('#last-name')).toBeVisible()
    await expect(page.locator('#postal-code')).toBeVisible()
    await page.waitForTimeout(2000)

})*/

/*test('TC_CHECKOUT_002 - Checkout with valid customer information', async ({ page}) => {

    await page.goto('https://www.saucedemo.com/inventory.html')
    await page.locator('//input[@id="user-name"]').fill('standard_user')
    await page.locator('//input[@id="password"]').fill('secret_sauce')
    await page.locator('//input[@id="login-button"]').click()
    await page.waitForTimeout(3000)

    const backPack = page.locator('.inventory_item').filter({hasText: 'Sauce Labs backpack'})
    await backPack.locator('button').click()
    await page.waitForTimeout(2000)

    await page.locator('.shopping_cart_link').click()
    await page.waitForTimeout(2000)
    await page.locator('#checkout').click()

    await expect(page).toHaveURL('https://www.saucedemo.com/checkout-step-one.html')
    await expect(page.locator('.title')).toHaveText('Checkout: Your Information')

    await page.locator('#first-name').fill('Surya')
    await page.locator('#last-name').fill('Sunny')
    await page.locator('#postal-code').fill('500032')
    await page.waitForTimeout(2000)

    await page.locator('#continue').click()

    await expect(page).toHaveURL('https://www.saucedemo.com/checkout-step-two.html')
    await expect(page.locator('.title')).toHaveText('Checkout: Overview')
    await page.waitForTimeout(2000)

})*/

/*test('TC_CHECKOUT_003 - Empty first name validation', async ({ page}) => {

    await page.goto('https://www.saucedemo.com/inventory.html')
    await page.locator('//input[@id="user-name"]').fill('standard_user')
    await page.locator('//input[@id="password"]').fill('secret_sauce')
    await page.locator('//input[@id="login-button"]').click()
    await page.waitForTimeout(3000)

    const backPack = page.locator('.inventory_item').filter({hasText: 'Sauce Labs backpack'})
    await backPack.locator('button').click()
    await page.waitForTimeout(2000)

    await page.locator('.shopping_cart_link').click()
    await page.waitForTimeout(2000)
    await page.locator('#checkout').click()

    await expect(page).toHaveURL('https://www.saucedemo.com/checkout-step-one.html')
    await expect(page.locator('.title')).toHaveText('Checkout: Your Information')

    await page.locator('#first-name').fill('')
    await page.locator('#last-name').fill('Sunny')
    await page.locator('#postal-code').fill('500032')
    await page.waitForTimeout(2000)

    await page.locator('#continue').click()

    await expect(page.locator('[data-test="error"]')).toHaveText('Error: First Name is required')
    await page.waitForTimeout(2000)

})*/

/*test('TC_CHECKOUT_004 - Empty last name validation', async ({ page}) => {

    await page.goto('https://www.saucedemo.com/inventory.html')
    await page.locator('//input[@id="user-name"]').fill('standard_user')
    await page.locator('//input[@id="password"]').fill('secret_sauce')
    await page.locator('//input[@id="login-button"]').click()
    await page.waitForTimeout(3000)

    const backPack = page.locator('.inventory_item').filter({hasText: 'Sauce Labs backpack'})
    await backPack.locator('button').click()
    await page.waitForTimeout(2000)

    await page.locator('.shopping_cart_link').click()
    await page.waitForTimeout(2000)
    await page.locator('#checkout').click()

    await expect(page).toHaveURL('https://www.saucedemo.com/checkout-step-one.html')
    await expect(page.locator('.title')).toHaveText('Checkout: Your Information')

    await page.locator('#first-name').fill('Surya')
    await page.locator('#last-name').fill('')
    await page.locator('#postal-code').fill('500032')
    await page.waitForTimeout(2000)

    await page.locator('#continue').click()

    await expect(page.locator('[data-test="error"]')).toHaveText('Error: Last Name is required')
    await page.waitForTimeout(2000)

})*/

/*test('TC_CHECKOUT_005 - Empty postal code validation', async ({ page}) => {

    await page.goto('https://www.saucedemo.com/inventory.html')
    await page.locator('//input[@id="user-name"]').fill('standard_user')
    await page.locator('//input[@id="password"]').fill('secret_sauce')
    await page.locator('//input[@id="login-button"]').click()
    await page.waitForTimeout(3000)

    const backPack = page.locator('.inventory_item').filter({hasText: 'Sauce Labs backpack'})
    await backPack.locator('button').click()
    await page.waitForTimeout(2000)

    await page.locator('.shopping_cart_link').click()
    await page.waitForTimeout(2000)
    await page.locator('#checkout').click()

    await expect(page).toHaveURL('https://www.saucedemo.com/checkout-step-one.html')
    await expect(page.locator('.title')).toHaveText('Checkout: Your Information')

    await page.locator('#first-name').fill('Surya')
    await page.locator('#last-name').fill('Sunny')
    await page.locator('#postal-code').fill('')
    await page.waitForTimeout(2000)

    await page.locator('#continue').click()

    await expect(page.locator('[data-test="error"]')).toHaveText('Error: Postal Code is required')
    await page.waitForTimeout(2000)

})*/

/*test('TC_CHECKOUT_006 - All fields empty validation', async ({ page}) => {

    await page.goto('https://www.saucedemo.com/inventory.html')
    await page.locator('//input[@id="user-name"]').fill('standard_user')
    await page.locator('//input[@id="password"]').fill('secret_sauce')
    await page.locator('//input[@id="login-button"]').click()
    await page.waitForTimeout(3000)

    const backPack = page.locator('.inventory_item').filter({hasText: 'Sauce Labs backpack'})
    await backPack.locator('button').click()
    await page.waitForTimeout(2000)

    await page.locator('.shopping_cart_link').click()
    await page.waitForTimeout(2000)
    await page.locator('#checkout').click()

    await expect(page).toHaveURL('https://www.saucedemo.com/checkout-step-one.html')
    await expect(page.locator('.title')).toHaveText('Checkout: Your Information')

    await page.locator('#first-name').fill('')
    await page.locator('#last-name').fill('')
    await page.locator('#postal-code').fill('')
    await page.waitForTimeout(2000)

    await page.locator('#continue').click()

    await expect(page.locator('[data-test="error"]')).toHaveText('Error: First Name is required')
    await page.waitForTimeout(2000)

})*/

/*test('TC_CHECKOUT_007 - Verify products on checkout overview', async ({ page}) => {

    await page.goto('https://www.saucedemo.com/inventory.html')
    await page.locator('//input[@id="user-name"]').fill('standard_user')
    await page.locator('//input[@id="password"]').fill('secret_sauce')
    await page.locator('//input[@id="login-button"]').click()
    await page.waitForTimeout(3000)

    const backPack = page.locator('.inventory_item').filter({hasText: 'Sauce Labs Backpack'})
    await backPack.locator('button').click()
    await page.waitForTimeout(2000)

    const bikeLight = page.locator('.inventory_item').filter({hasText: 'Sauce Labs Bike Light'})
    await bikeLight.locator('button').click()
    await page.waitForTimeout(2000)

    await page.locator('.shopping_cart_link').click()
    await page.waitForTimeout(2000)
    await page.locator('#checkout').click()

    await expect(page).toHaveURL('https://www.saucedemo.com/checkout-step-one.html')
    await expect(page.locator('.title')).toHaveText('Checkout: Your Information')

    await page.locator('#first-name').fill('Surya')
    await page.locator('#last-name').fill('Sunny')
    await page.locator('#postal-code').fill('500032')
    await page.waitForTimeout(2000)

    await page.locator('#continue').click()

    await expect(page.locator('.title')).toHaveText('Checkout: Overview')
    await expect(page.locator('.cart_item')).toHaveCount(2)

    const actualNames = await page.locator('.inventory_item_name').allTextContents()
    const expectedNames = [
        'Sauce Labs Backpack',
        'Sauce Labs Bike Light'
    ]

    const actualPrices = await page.locator('.inventory_item_price').allTextContents()
    const expectedPrices = ['$29.99', '$9.99']

    const actualQuantities = await page.locator('.cart_quantity').allTextContents()
    const expectedQuantities = ['1', '1']

    await page.waitForTimeout(2000)

})*/

/*test('TC_CHECKOUT_008 - Verify total item calculation', async ({ page}) => {

    await page.goto('https://www.saucedemo.com/inventory.html')
    await page.locator('//input[@id="user-name"]').fill('standard_user')
    await page.locator('//input[@id="password"]').fill('secret_sauce')
    await page.locator('//input[@id="login-button"]').click()
    await page.waitForTimeout(3000)

    const backPack = page.locator('.inventory_item').filter({hasText: 'Sauce Labs Backpack'})
    await backPack.locator('button').click()
    await page.waitForTimeout(2000)

    const bikeLight = page.locator('.inventory_item').filter({hasText: 'Sauce Labs Bike Light'})
    await bikeLight.locator('button').click()
    await page.waitForTimeout(2000)

    await page.locator('.shopping_cart_link').click()
    await page.waitForTimeout(2000)
    await page.locator('#checkout').click()

    await expect(page).toHaveURL('https://www.saucedemo.com/checkout-step-one.html')
    await expect(page.locator('.title')).toHaveText('Checkout: Your Information')

    await page.locator('#first-name').fill('Surya')
    await page.locator('#last-name').fill('Sunny')
    await page.locator('#postal-code').fill('500032')
    await page.waitForTimeout(2000)

    await page.locator('#continue').click()

    await expect(page.locator('.summary_subtotal_label')).toHaveText('Item total: $39.98')

    await page.waitForTimeout(2000)

})*/

/*test('TC_CHECKOUT_009 - Verify tax and order total', async ({ page}) => {

    await page.goto('https://www.saucedemo.com/inventory.html')
    await page.locator('//input[@id="user-name"]').fill('standard_user')
    await page.locator('//input[@id="password"]').fill('secret_sauce')
    await page.locator('//input[@id="login-button"]').click()
    await page.waitForTimeout(3000)

    const backPack = page.locator('.inventory_item').filter({hasText: 'Sauce Labs Backpack'})
    await backPack.locator('button').click()
    await page.waitForTimeout(2000)

    const bikeLight = page.locator('.inventory_item').filter({hasText: 'Sauce Labs Bike Light'})
    await bikeLight.locator('button').click()
    await page.waitForTimeout(2000)

    await page.locator('.shopping_cart_link').click()
    await page.waitForTimeout(2000)
    await page.locator('#checkout').click()

    await expect(page).toHaveURL('https://www.saucedemo.com/checkout-step-one.html')
    await expect(page.locator('.title')).toHaveText('Checkout: Your Information')

    await page.locator('#first-name').fill('Surya')
    await page.locator('#last-name').fill('Sunny')
    await page.locator('#postal-code').fill('500032')
    await page.waitForTimeout(2000)

    await page.locator('#continue').click()

    await expect(page.locator('.summary_subtotal_label')).toHaveText('Item total: $39.98')
    await expect(page.locator('.summary_tax_label')).toHaveText('Tax: $3.20')
    await expect(page.locator('.summary_total_label')).toHaveText('Total: $43.18')

    await page.waitForTimeout(2000)

})*/

/*test('TC_CHECKOUT_010 - Successful order placement', async ({ page}) => {

    await page.goto('https://www.saucedemo.com/inventory.html')
    await page.locator('//input[@id="user-name"]').fill('standard_user')
    await page.locator('//input[@id="password"]').fill('secret_sauce')
    await page.locator('//input[@id="login-button"]').click()
    await page.waitForTimeout(3000)

    const backPack = page.locator('.inventory_item').filter({hasText: 'Sauce Labs Backpack'})
    await backPack.locator('button').click()
    await page.waitForTimeout(2000)

    await page.locator('.shopping_cart_link').click()
    await page.waitForTimeout(2000)
    await page.locator('#checkout').click()

    await expect(page).toHaveURL('https://www.saucedemo.com/checkout-step-one.html')
    await expect(page.locator('.title')).toHaveText('Checkout: Your Information')

    await page.locator('#first-name').fill('Surya')
    await page.locator('#last-name').fill('Sunny')
    await page.locator('#postal-code').fill('500032')
    await page.waitForTimeout(2000)

    await page.locator('#continue').click()
    await page.waitForTimeout(2000)
    await page.locator('#finish').click()


    await expect(page).toHaveURL('https://www.saucedemo.com/checkout-complete.html')
    await expect(page.locator('.title')).toHaveText('Checkout: Complete!')
    await expect(page.locator('.complete-header')).toHaveText('Thank you for your order!')
    await expect(page.locator('.complete-text')).toHaveText('Your order has been dispatched, and will arrive just as fast as the pony can get there!')

    await page.waitForTimeout(2000)

})*/

/*test('TC_CHECKOUT_011 - Cancel checkout from information page', async ({ page}) => {

    await page.goto('https://www.saucedemo.com/inventory.html')
    await page.locator('//input[@id="user-name"]').fill('standard_user')
    await page.locator('//input[@id="password"]').fill('secret_sauce')
    await page.locator('//input[@id="login-button"]').click()
    await page.waitForTimeout(3000)

    const backPack = page.locator('.inventory_item').filter({hasText: 'Sauce Labs Backpack'})
    await backPack.locator('button').click()
    await page.waitForTimeout(2000)

    await page.locator('.shopping_cart_link').click()
    await page.waitForTimeout(2000)
    await page.locator('#checkout').click()

    await page.locator('#cancel').click()
    await expect(page).toHaveURL('https://www.saucedemo.com/cart.html')
    await page.waitForTimeout(2000)

    await expect(page.locator('.cart_item')).toHaveCount(1)
    await expect(page.locator('.cart_item')).toContainText('Sauce Labs Backpack')
    await expect(page.locator('.shopping_cart_badge')).toHaveText('1')
    await page.waitForTimeout(2000)

})*/

/*test('TC_CHECKOUT_012 - Cancel checkout from overview page', async ({ page}) => {

    await page.goto('https://www.saucedemo.com/inventory.html')
    await page.locator('//input[@id="user-name"]').fill('standard_user')
    await page.locator('//input[@id="password"]').fill('secret_sauce')
    await page.locator('//input[@id="login-button"]').click()
    await page.waitForTimeout(3000)

    const backPack = page.locator('.inventory_item').filter({hasText: 'Sauce Labs Backpack'})
    await backPack.locator('button').click()
    await page.waitForTimeout(2000)

    await page.locator('.shopping_cart_link').click()
    await page.waitForTimeout(2000)
    await page.locator('#checkout').click()

    await page.locator('#first-name').fill('Surya')
    await page.locator('#last-name').fill('Sunny')
    await page.locator('#postal-code').fill('500032')
    await page.waitForTimeout(2000)
    await page.locator('#continue').click()
    await page.waitForTimeout(2000)
    await page.locator('#cancel').click()
    await page.waitForTimeout(2000)

    await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html')
    await expect(page.locator('.title')).toHaveText('Products')
    await expect(page.locator('.shopping_cart_badge')).toHaveText('1')
    await expect(backPack.locator('button')).toHaveText('Remove')
    await page.waitForTimeout(2000)

})*/

/*test('TC_CHECKOUT_013 - Cart cleared after successful logout', async ({ page}) => {

    await page.goto('https://www.saucedemo.com/inventory.html')
    await page.locator('//input[@id="user-name"]').fill('standard_user')
    await page.locator('//input[@id="password"]').fill('secret_sauce')
    await page.locator('//input[@id="login-button"]').click()
    await page.waitForTimeout(3000)

    const backPack = page.locator('.inventory_item').filter({hasText: 'Sauce Labs Backpack'})
    await backPack.locator('button').click()
    await page.waitForTimeout(2000)

    await page.locator('.shopping_cart_link').click()
    await page.waitForTimeout(2000)
    await page.locator('#checkout').click()

    await page.locator('#first-name').fill('Surya')
    await page.locator('#last-name').fill('Sunny')
    await page.locator('#postal-code').fill('500032')
    await page.waitForTimeout(2000)
    await page.locator('#continue').click()
    await page.waitForTimeout(2000)
    await page.locator('#finish').click()
    await page.waitForTimeout(2000)

    await expect(page.locator('.complete-header')).toHaveText('Thank you for your order!')
    await page.waitForTimeout(2000)
    await page.locator('#back-to-products').click()

    await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html')
    await expect(page.locator('.shopping_cart_badge')).toHaveCount(0)
    await expect(backPack.locator('button')).toHaveText('Add to cart')
    await page.waitForTimeout(2000)

})*/