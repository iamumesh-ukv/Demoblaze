const { expect } = require('@playwright/test');

class CheckoutPage {

    constructor(page) {

        this.page = page;

        this.nameInput = page.locator("#name");
        this.countryInput = page.locator("#country");
        this.cityInput = page.locator("#city");
        this.cardInput = page.locator("#card");
        this.monthInput = page.locator("#month");
        this.yearInput = page.locator("#year");

        this.purchaseBtn = page.locator("//button[text()='Purchase']");
        this.confirmationMsg = page.locator(".sweet-alert h2");
    }

    async fillOrderDetails() {

        await this.nameInput.fill("Umesh");
        await this.countryInput.fill("India");
        await this.cityInput.fill("Delhi");
        await this.cardInput.fill("123456789");
        await this.monthInput.fill("May");
        await this.yearInput.fill("2026");
    }

    async clickPurchase() {
        await this.purchaseBtn.click();
    }

    async verifyPurchaseSuccess() {
        await expect(this.confirmationMsg).toContainText("Thank you");
    }
}

module.exports = CheckoutPage;