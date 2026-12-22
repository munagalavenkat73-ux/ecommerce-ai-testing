const {test, expect} = require('@playwright/test')
test('TC_NEG_001 - Login with invalid username and password', async ({ page}) => {

    await page.goto('https://www.saucedemo.com/inventory.html')
    await page.locator('//input[@id="user-name"]').fill('invalid_user')
    await page.locator('//input[@id="password"]').fill('wrong_password')
    await page.locator('//input[@id="login-button"]').click()
    await page.waitForTimeout(3000)

    await expect(page.locator('[data-test="error"]'))
        .toHaveText('Epic sadface: Username and password do not match any user in this service')
    await expect(page).toHaveURL('https://www.saucedemo.com/')
    await page.waitForTimeout(3000)    

})

test('TC_NEG_002 - Login with locked out user', async ({ page}) => {

    await page.goto('https://www.saucedemo.com/inventory.html')
    await page.locator('//input[@id="user-name"]').fill('locked_out_user')
    await page.locator('//input[@id="password"]').fill('secret_sauce')
    await page.locator('//input[@id="login-button"]').click()
    await page.waitForTimeout(3000)

    await expect(page.locator('[data-test="error"]'))
        .toHaveText('Epic sadface: Sorry, this user has been locked out.')
    await expect(page).toHaveURL('https://www.saucedemo.com/')
    await page.waitForTimeout(3000)    

})

test('TC_NEG_003 - Special characters in user name', async ({ page}) => {

    await page.goto('https://www.saucedemo.com/inventory.html')
    await page.locator('//input[@id="user-name"]').fill('@#$%^&*()')
    await page.locator('//input[@id="password"]').fill('secret_sauce')
    await page.locator('//input[@id="login-button"]').click()
    await page.waitForTimeout(3000)

    await expect(page.locator('[data-test="error"]'))
        .toHaveText('Epic sadface: Username and password do not match any user in this service')
    await expect(page).toHaveURL('https://www.saucedemo.com/')
    await page.waitForTimeout(3000)    

})

test('TC_NEG_004 - Spaces in user name and password', async ({ page}) => {

    await page.goto('https://www.saucedemo.com/inventory.html')
    await page.locator('//input[@id="user-name"]').fill(' standard_user ')
    await page.locator('//input[@id="password"]').fill(' secret_sauce ')
    await page.locator('//input[@id="login-button"]').click()
    await page.waitForTimeout(3000)

    await expect(page.locator('[data-test="error"]'))
        .toHaveText('Epic sadface: Username and password do not match any user in this service')
    await expect(page).toHaveURL('https://www.saucedemo.com/')
    await page.waitForTimeout(3000)    

})

test('TC_NEG_005 - Refresh products page after login', async ({ page}) => {

    await page.goto('https://www.saucedemo.com/inventory.html')
    await page.locator('//input[@id="user-name"]').fill('standard_user')
    await page.locator('//input[@id="password"]').fill('secret_sauce')
    await page.locator('//input[@id="login-button"]').click()
    await page.waitForTimeout(3000)

    await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html')
    await expect(page.locator('.title')).toHaveText('Products')
    await page.waitForTimeout(3000)  
    await page.reload()  

    await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html')
    await expect(page.locator('.title')).toHaveText('Products')

    await expect(page.locator('.inventory_item')).toHaveCount(6)
    await page.waitForTimeout(2000)

})

test('TC_NEG_006 - Remove all products from cart', async ({ page}) => {

    await page.goto('https://www.saucedemo.com/inventory.html')
    await page.locator('//input[@id="user-name"]').fill('standard_user')
    await page.locator('//input[@id="password"]').fill('secret_sauce')
    await page.locator('//input[@id="login-button"]').click()
    await page.waitForTimeout(3000)

    const backPack = page.locator('.inventory_item').filter({ hasText: 'Sauce Labs Backpack'})
    await backPack.locator('button').click()

    const bikeLight = page.locator('.inventory_item').filter({ hasText: 'Sauce Labs Bike Light'})
    await bikeLight.locator('button').click()

    await page.locator('.shopping_cart_link').click()
    await expect(page.locator('.cart_item')).toHaveCount(2)
    await page.waitForTimeout(2000)

    const cartBackPack = page.locator('.cart_item').filter({ hasText: 'Sauce Labs Backpack' })
    await cartBackPack.locator('button').click()
    await page.waitForTimeout(2000)


    const cartBikeLight = page.locator('.cart_item').filter({ hasText: 'Sauce Labs Bike Light' })
    await cartBikeLight.locator('button').click()
    await page.waitForTimeout(2000)
    
    await expect(page.locator('.cart_item')).toHaveCount(0)
    await expect(page.locator('.shopping_cart_badge')).toHaveCount(0)
    await page.waitForTimeout(2000)

})

test('TC_NEG_007 - Repeated add to cart action', async ({ page}) => {

    await page.goto('https://www.saucedemo.com/inventory.html')
    await page.locator('//input[@id="user-name"]').fill('standard_user')
    await page.locator('//input[@id="password"]').fill('secret_sauce')
    await page.locator('//input[@id="login-button"]').click()
    await page.waitForTimeout(3000)

    const backPack = page.locator('.inventory_item').filter({ hasText: 'Sauce Labs Backpack'})
    await backPack.locator('button').click()
    await page.waitForTimeout(2000)

    await expect(backPack.locator('button')).toHaveText('Remove')
    await expect(page.locator('.shopping_cart_badge')).toHaveText('1')
    await expect(backPack.locator('button')).not.toHaveText('Add to Cart')
    await page.locator('.shopping_cart_link').click()
    await expect(page.locator('.cart_item')).toHaveCount(1)
    await expect(page.locator('.cart_item')).toContainText('Sauce Labs Backpack')
    await page.waitForTimeout(2000)

})