class CheckoutPage {

    constructor(page) {

        this.page = page
        this.firstNameInput = page.locator('#first-name')
        this.lastNameInput = page.locator('#last-name')
        this.postalCodeInput = page.locator('#postal-code')

        this.checkoutButton = page.locator('#checkout')
        this.continueButton = page.locator('#continue')
        this.finishButton = page.locator('#finish')
        this.cancelButton = page.locator('#cancel')

        this.checkoutNames = page.locator('.cart_item')
        this.productNames = page.locator('.cart_item .inventory_item_name')
        this.productPrices = page.locator('.inventory_item_price')
        this.productQuantities = page.locator('.cart_quantity')

        this.itemTotal = page.locator('.summary_subtotal_label')
        this.tax = page.locator('.summary_tax_label')
        this.total = page.locator('.summary_total_label')

        this.completeHeader = page.locator('.complete-header')
        this.errorMessage = page.locator('[data-test="error"]')
        this.checkoutHeading = page.locator('.title')

    }

    async enterFirstName(firstName) {
        await this.firstNameInput.fill(firstName)
    }

    async enterLastName(lastName) {
        await this.lastNameInput.fill(lastName)
    }

    async enterPostalCode(postalCode) {
        await this.postalCodeInput.fill(postalCode)
    }

    async enterCustomerInformation(firstName, lastName, postalCode) {
        await this.enterFirstName(firstName)
        await this.enterLastName(lastName)
        await this.enterPostalCode(postalCode)
    }

    async checkout() {
        await this.checkoutButton.click()
    }


    async continueCheckout() {
        await this.continueButton.click()
    }

    async finishOrder() {
        await this.finishButton.click()
    }

    async cancelCheckout() {
        await this.cancelButton.click()
    }

    async getProductNames() {
        return await this.productNames.allTextContents()
    }

    async getProductPrices() {
        return await this.productPrices.allTextContents()
    }

    async getProductQuantities() {
        return await this.productQuantities.allTextContents()
    }

    async getItemTotal() {
        return await this.itemTotal.textContent()
    }

    async getTax() {
        return await this.tax.taxContent()
    }

    async getTotal() {
        return await this.total.textContent()
    }

    async getOrderConfirmation() {
        return await this.completeHeader.textContent()
    }

    /*async isCheckoutOverviewDisplayed() {
        return await this.checkoutHeading.taxContent === 'Checkout: Overview'
    }*/

    async isCheckoutOverviewDisplayed() {
        const heading = await this.checkoutHeading.textContent()
        console.log('Checkout heading: ', heading)

        return heading === 'Checkout: Overview'

    }

}

module.exports = { CheckoutPage }