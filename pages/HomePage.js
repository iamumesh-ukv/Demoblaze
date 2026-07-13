class HomePage {

    constructor(page) {

        this.page = page;

        // Categories // Locators
        this.phoneCategory = page.locator("//a[text()='Phones']");
        this.laptopCategory = page.locator("//a[text()='Laptops']");
        this.monitorCategory = page.locator("//a[text()='Monitors']");

        // Product
        this.firstProduct = page.locator(".hrefch").first();

        // Navbar
        this.cartLink = page.locator("#cartur");
        this.homeLink = page.locator("//a[text()='Home ']");
    }

    //Select product from phone category
    async selectPhonesCategory() {
        await this.phoneCategory.click();
    }

    async openFirstProduct() {
        await this.firstProduct.click();
    }

    async goToCart() {
        await this.cartLink.click();
    }
}

module.exports = HomePage;