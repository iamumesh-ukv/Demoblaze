class ProductPage {

    constructor(page) {

        this.page = page;

        this.productTitle = page.locator(".name");
        this.productPrice = page.locator(".price-container");
        this.addToCartBtn = page.locator("//a[text()='Add to cart']");
    }

    async getProductName() {
        return await this.productTitle.textContent();
    }

    async clickAddToCart() {

        // Handle Alert
        this.page.once('dialog', async dialog => {
            console.log(dialog.message());
            await dialog.accept();
        });

        await this.addToCartBtn.click();
    }
}

module.exports = ProductPage;