const { test:base } = require('@playwright/test')

const { LoginPage } = require('../pages/LoginPage')
const { ProductsPage } = require('../pages/ProductsPage')
const { CartPage } = require('../pages/CartPage')
const { CheckoutPage } = require('../pages/CheckoutPage')

const { testData } = require('../test-data/testData')

exports.test = base.extend({

//Login page fixture
loginPage: async ({ page }, use) => {
    const loginPage = new LoginPage(page)
    await use(loginPage)
},

//products page fixture
productsPage: async ({ page }, use) => {
    const productsPage = new ProductsPage(page)
    await use(productsPage)
},

//Cart page fixture
cartPage: async ({ page }, use) => {
    const cartPage = new CartPage(page)
    await use(cartPage)
},

//Checkout page fixture
checkoutPage: async ({ page }, use) => {
    const checkoutPage = new CheckoutPage(page)
    await use(checkoutPage)
},

//Login fixtures for tests requiring authentication
loggedIn: async ({ loginPage }, use) => {

    await loginPage.openLoginPage()
    await loginPage.login(
        testData.login.validUser.username,
        testData.login.validUser.password
    )

    await use(loginPage)

}

})

exports.expect = base.expect