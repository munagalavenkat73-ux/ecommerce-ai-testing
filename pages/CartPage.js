class CartPage {

    constructor(page) {
        this.page = page

        this.cartIcon = page.locator('.shopping_cart_link')
        this.cartBadge = page.locator('.shopping_cart_badge')
        this.cartItems = page.locator('.cart_item')
        this.cartProductNames = page.locator('.cart_item .inventory_item_name')
        this.cartQuantities = page.locator('.cart_quantity')
        this.continueShoppingButton = page.locator('#continue-shopping')
        this.checkoutButton = page.locator('#checkout')

    }

    /*async addProductToCart(productName) {
        const product = this.page.locator('.inventory_item').filter({hasText: productName})
        await product.locator('button').click()
    }*/

    /*async addProductToCart(productName) {

    const product = this.page.locator('.inventory_item').filter({
        has: this.page.locator('.inventory_item_name', {
            hasText: productName})
    })

    await product.locator('button').click();

    }*/

    async addProductToCart(productName) {

    const product = this.page.locator('.inventory_item').filter({ hasText: productName })

    console.log('Product count:', await product.count())
    console.log('Button before click:', await product.locator('button').textContent())

    await product.locator('button').click()

    console.log('Button after click:', await product.locator('button').textContent())
    console.log('Cart badge:',await this.getCartBadgeCount())

    }

    async openCart() {
        await this.cartIcon.click()
    }

    async getCartBadgeCount() {
        if (await this.cartBadge.count() === 0) {
            return 0
        }

        return Number(await this.cartBadge.textContent())
    }

    async getCartProductNames() {
        return await this.cartProductNames.allTextContents()
    }

    async getCartItemCount() {
        return await this.cartProductNames.count()
    }

    async getCartQuantities() {
        return await this.cartQuantities.allTextContents()
    }

    async removeProductFromCart(productName) {

    const product = this.cartItems.filter({ hasText: productName });
        await product.locator('button').click();
    }

    async removeProductFromProductsPage(productName) {
    const product = this.page.locator('.inventory_item').filter({ hasText: productName })
        await product.locator('button').click();
    }

    async continueShopping() {
        await this.continueShoppingButton.click()
    }

    async checkout() {
        await this.checkoutButton.click();
    }

    getCartProductByName(productName) {
        return this.cartProductNames.filter({ hasText: productName })
    }

    /*async isProductInCart(productName) {
        return await this.getCartProductByName(productName).isVisible()
    }*/

    async isProductInCart(productName) {
        await this.getCartProductByName(productName).
        waitFor({ state: 'visible' })

    return true
    
    }

}

module.exports = { CartPage }