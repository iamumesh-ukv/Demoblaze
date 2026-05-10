const { expect } = require('@playwright/test');

class CartPage {

    constructor(page) {

        this.page = page;

        this.cartProduct = page.locator(".success td:nth-child(2)");
        this.placeOrderBtn = page.locator("//button[text()='Place Order']");
    }

    async verifyProductAdded(productName) {
        await expect(this.cartProduct).toContainText(productName);
    }

    async clickPlaceOrder() {
        await this.placeOrderBtn.click();
    }
}

module.exports = CartPage;