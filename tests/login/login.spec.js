const { test, expect } = require('../../fixtures/fixtures')

//const { LoginPage } = require('../../pages/LoginPage')
const { testData } = require('../../test-data/testData.js')
//in testData.js kept all the test data instead of 
// writing separately for each test case and imported

/*let loginPage

test.beforeEach(async ({ page }) => {

    loginPage = new LoginPage(page)
    await loginPage.openLoginPage()

})*/

test.afterEach(async ({ page }) => {

    console.log('Test execution completed')

})

/*test('TC_LOGIN_001 - Login with valid credentials', async ({ page }) => {

    //const loginPage = new LoginPage(page)
    //await loginPage.openLoginPage()
    //removed above two lines from all test cases as the above lines of code
    //is repeated and can implement beforeeach instead of writing for each case
    await loginPage.login('standard_user', 'secret_sauce')
    await page.waitForTimeout(5000)

    await expect(page).toHaveTitle('Swag Labs')
    await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html')
    await expect(page.locator('.title')).toHaveText('Products')

})*/

test('TC_LOGIN_001 - Login with valid credentials', async ({ page, loginPage }) => {

    //const loginPage = new LoginPage(page)
    //await loginPage.openLoginPage()
    //removed above two lines from all test cases as the above lines of code
    //is repeated and can implement beforeeach instead of writing for each case
    //await loginPage.login('standard_user', 'secret_sauce')***
    //replaced above credentials with below as we already created 
    //separate file for all credentials instead of writing separately for each case

    //below line is added as loginPage fixture creates page object
    //but doesn't automatically open the website
    await loginPage.openLoginPage()

    await loginPage.login(
        testData.login.validUser.username,
        testData.login.validUser.password
    )
    //await page.waitForTimeout(3000)

    await expect(page).toHaveTitle('Swag Labs')
    await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html')
    //await expect(page.locator('.title')).toHaveText('Products')
    //replacing the above assertion with this

    const loginSuccess = await loginPage.isLoginSuccessful()
    expect(loginSuccess).toBeTruthy()

})

test('TC_LOGIN_002 - Login with invalid username', async ({ page, loginPage }) => {

    //await loginPage.login('invalid_user', 'secret_sauce')
    //replacing above login with below code

    await loginPage.openLoginPage()

    await loginPage.login(
        testData.login.invalidUser.username,
        testData.login.invalidUser.password
    )
    //await page.waitForTimeout(3000)

    await expect(loginPage.errorMessage)
        .toHaveText('Epic sadface: Username and password do not match any user in this service')

})

test('TC_LOGIN_003 - Login with invalid password', async ({ page,loginPage }) => {

   await loginPage.openLoginPage()

    //await loginPage.login('standard_user', 'wrong_password')
    
    await loginPage.login(
        testData.login.invalidPassword.username,
        testData.login.invalidPassword.password
    )
    //await page.waitForTimeout(3000)

    await expect(loginPage.errorMessage)
        .toHaveText('Epic sadface: Username and password do not match any user in this service')

})

test('TC_LOGIN_004 - Login with empty username', async ({ page, loginPage }) => {

    await loginPage.openLoginPage()

    await loginPage.login('', 'secret_sauce')
    //await page.waitForTimeout(3000)

    await expect(loginPage.errorMessage)
        .toHaveText('Epic sadface: Username is required')

})

test('TC_LOGIN_005 - Login with empty password', async ({ page, loginPage }) => {

    await loginPage.openLoginPage()

    await loginPage.login('standard_user', '')
    //await page.waitForTimeout(3000)

    await expect(loginPage.errorMessage)
        .toHaveText('Epic sadface: Password is required')

})

test('TC_LOGIN_006 - Login with both fields empty', async ({ page, loginPage }) => {

    await loginPage.openLoginPage()

    await loginPage.login('', '')
    //await page.waitForTimeout(3000)

    await expect(loginPage.errorMessage)
        .toHaveText('Epic sadface: Username is required')

})

test('TC_LOGIN_007 - Login with locked-out user', async ({ page, loginPage }) => {

    await loginPage.openLoginPage()

    //await loginPage.login('locked_out_user', 'secret_sauce')
    
    await loginPage.login(
        testData.login.lockedUser.username,
        testData.login.lockedUser.password
    )
    //await page.waitForTimeout(3000)

    await expect(loginPage.errorMessage)
        .toHaveText('Epic sadface: Sorry, this user has been locked out.')

})

test('TC_LOGIN_008 - Verify invalid credentials error message', async ({ page, loginPage }) => {

    await loginPage.openLoginPage()

    //await loginPage.login('wrong_user', 'wrong_password')
    
    await loginPage.login(
        testData.login.invalidCredentials.username,
        testData.login.invalidCredentials.password
    )
    //await page.waitForTimeout(3000)

    await expect(loginPage.errorMessage).toBeVisible()
    await expect(loginPage.errorMessage)
        .toHaveText('Epic sadface: Username and password do not match any user in this service')

})

test('TC_LOGIN_009 - Verify browser back after logout', async ({ page, loginPage }) => {

    await loginPage.openLoginPage()

    //await loginPage.login('standard_user', 'secret_sauce')
    
    await loginPage.login(
        testData.login.validUser.username,
        testData.login.validUser.password
    )
    //await page.waitForTimeout(3000)

    await page.locator('#react-burger-menu-btn').click()
    await page.waitForTimeout(2000)
    await page.locator('#logout_sidebar_link').click()
    await page.waitForTimeout(2000)

    await page.goBack()

})

/*test('TC_LOGIN_001 - Login with valid credentials', async ({ page }) => {

    await page.goto('https://www.saucedemo.com/')
    await page.locator("//input[@id='user-name']").fill('standard_user')
    await page.locator("//input[@id='password']").fill('secret_sauce')
    await page.waitForTimeout(5000)
    await page.locator("//input[@id='login-button']").click()
    await page.waitForTimeout(5000)

    await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html")
    await expect(page).toHaveTitle("Swag Labs")
    await expect(page.locator("//span[@class='title']")).toHaveText("Products")

})*/

/*test('TC_LOGIN_002 - Login with invalid username', async ({ page }) => {

    await page.goto('https://www.saucedemo.com/')
    await page.locator("//input[@id='user-name']").fill('invalid_user')
    await page.locator("//input[@id='password']").fill('secret_sauce')
    await page.waitForTimeout(5000)
    await page.locator("//input[@id='login-button']").click()
    await page.waitForTimeout(5000)

    await expect(page).toHaveURL("https://www.saucedemo.com/")
    await expect(page.locator('[data-test="error"]')).
        toHaveText('Epic sadface: Username and password do not match any user in this service')

})*/

/*test('TC_LOGIN_003 - Login with invalid password', async ({ page }) => {

    await page.goto('https://www.saucedemo.com/')
    await page.locator("//input[@id='user-name']").fill('standard_user')
    await page.locator("//input[@id='password']").fill('wrong_password')
    await page.waitForTimeout(5000)
    await page.locator("//input[@id='login-button']").click()
    await page.waitForTimeout(5000)

    await expect(page).toHaveURL("https://www.saucedemo.com/")
    await expect(page.locator('[data-test="error"]')).
        toHaveText('Epic sadface: Username and password do not match any user in this service')

})*/

/*test('TC_LOGIN_004 - Login with empty username', async ({ page }) => {

    await page.goto('https://www.saucedemo.com/')
    await page.locator("//input[@id='password']").fill('secret_sauce')
    await page.waitForTimeout(5000)
    await page.locator("//input[@id='login-button']").click()
    await page.waitForTimeout(5000)

    await expect(page).toHaveURL("https://www.saucedemo.com/")
    await expect(page.locator('[data-test="error"]')).
        toHaveText('Epic sadface: Username is required')
})*/

/*test('TC_LOGIN_005 - Login with empty password', async ({ page }) => {

    await page.goto('https://www.saucedemo.com/')
    await page.locator("//input[@id='user-name']").fill('standard_user')
    await page.waitForTimeout(5000)
    await page.locator("//input[@id='login-button']").click()
    await page.waitForTimeout(5000)

    await expect(page).toHaveURL("https://www.saucedemo.com/")
    await expect(page.locator('[data-test="error"]')).
        toHaveText('Epic sadface: Password is required')

})*/

/*test('TC_LOGIN_006 - Login with both fields empty', async ({ page }) => {

    await page.goto('https://www.saucedemo.com/')
    await page.locator("//input[@id='login-button']").click()
    await page.waitForTimeout(5000)

    await expect(page).toHaveURL("https://www.saucedemo.com/")
    await expect(page.locator('[data-test="error"]')).
        toHaveText('Epic sadface: Username is required')
})*/

/*test('TC_LOGIN_007 - Login with locked-out user', async ({ page }) => {

    await page.goto('https://www.saucedemo.com/')
    await page.locator("//input[@id='user-name']").fill('locked_out_user')
    await page.locator("//input[@id='password']").fill('secret_sauce')
    await page.waitForTimeout(5000)
    await page.locator("//input[@id='login-button']").click()
    await page.waitForTimeout(5000)

    await expect(page).toHaveURL("https://www.saucedemo.com/")
    await expect(page.locator('[data-test="error"]')).
        toHaveText('Epic sadface: Sorry, this user has been locked out.')

})*/

/*test('TC_LOGIN_008 - Verify invalid credentials error message', async ({ page }) => {

    await page.goto('https://www.saucedemo.com/')
    await page.locator("//input[@id='user-name']").fill('invalid_user')
    await page.locator("//input[@id='password']").fill('wrong_password')
    await page.waitForTimeout(5000)
    await page.locator("//input[@id='login-button']").click()
    await page.waitForTimeout(5000)

    await expect(page).toHaveURL("https://www.saucedemo.com/")
    await expect(page.locator('[data-test="error"]')).
        toHaveText('Epic sadface: Username and password do not match any user in this service')

})*/

/*test('TC_LOGIN_009 - Verify browser back after logout', async ({ page }) => {

    await page.goto('https://www.saucedemo.com/')
    await page.locator("//input[@id='user-name']").fill('standard_user')
    await page.locator("//input[@id='password']").fill('secret_sauce')
    await page.waitForTimeout(5000)
    await page.locator("//input[@id='login-button']").click()
    await page.waitForTimeout(5000)

    await expect(page.locator('.title')).toHaveText('Products')
    await page.waitForTimeout(5000)

    await page.locator("//button[@id='react-burger-menu-btn']").click()
    await page.locator("//a[@id='logout_sidebar_link']").click()
    await page.waitForTimeout(5000)

    await expect(page.locator("#login-button")).toBeVisible()
    await page.waitForTimeout(5000)

    await page.goBack()

    await expect(page.locator('[data-test="error"]')).
        toHaveText("Epic sadface: You can only access '/inventory.html' when you are logged in.")

    
})*/