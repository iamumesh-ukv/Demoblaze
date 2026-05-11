const { test } = require('@playwright/test');

const LoginPage = require('../pages/LoginPage');
const HomePage = require('../pages/HomePage');
const ProductPage = require('../pages/ProductPage');
const CartPage = require('../pages/CartPage');

test.describe('Add To Cart Module', () => {

    test.beforeEach(async ({ page }) => {
        await page.goto('https://www.demoblaze.com/');
    });

    test('Verify User Can Add Product To Cart', async ({ page }) => {

        const loginPage = new LoginPage(page);
        const homePage = new HomePage(page);
        const productPage = new ProductPage(page);
        const cartPage = new CartPage(page);

        // Login
        await loginPage.openLoginModal();
        await loginPage.loginTest('Adam', 'Adam123');

        // Select Product
        await homePage.selectPhonesCategory();
        await homePage.openFirstProduct();

        // Save Product Name
        const productName = await productPage.getProductName();

        // Add To Cart
        await productPage.clickAddToCart();

        // Navigate To Cart
        await homePage.goToCart();

        // Validation
        await cartPage.verifyProductAdded(productName);
    });
});