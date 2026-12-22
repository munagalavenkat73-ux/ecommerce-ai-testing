class ProductsPage {

    constructor(page) {

        this.page = page

        this.productsHeading = page.locator('.title')
        this.productItems = page.locator('.inventory_item')
        this.productNames = page.locator('.inventory_item_name')
        this.productPrices = page.locator('.inventory_item_price')
        this.productDescriptions = page.locator('.inventory_item_desc')
        this.productImages = page.locator('.inventory_item_img img')
        this.sortDropdown = page.locator('.product_sort_container')

    }

    async getProductCount() {
        return await this.productItems.count()
    }

    async getProductNames() {
        return await this.productNames.allTextContents()
    }

    async getProductPrices() {
        return await this.productPrices.allTextContents()
    }

    async getProductDescriptions() {
        return await this.productDescriptions.allTextContents();
    }

    async getProductImages() {
        return await this.productImages.evaluateAll(images =>
            images.map(image => ({
                loaded: image.complete,
                width: image.naturalWidth
            }))
        );
    }

    async sortProducts(sortOption){
        await this.sortDropdown.selectOption(sortOption)
    }

    getProductByName(productName) {
        return this.page.locator('.inventory_item_name', { hasText: productName })
    }

    /*async openProduct(productName) {
        await this.productNames.filter({ hasText: productName }).click()
    }*/

    async openProduct(productName) {
        await this.getProductByName(productName).click()
    }

    async getProductsHeading() {
        return await this.productsHeading.textContent()
    }

}

module.exports = {ProductsPage}