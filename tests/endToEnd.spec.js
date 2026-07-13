const { test } = require('@playwright/test');

const LoginPage = require('../pages/LoginPage');
const HomePage = require('../pages/HomePage');
const ProductPage = require('../pages/ProductPage');
const CartPage = require('../pages/CartPage');
const CheckoutPage = require('../pages/CheckoutPage');

test.describe('End To End Flow', () => {

    test.beforeEach(async ({ page }) => {
        await page.goto('https://www.demoblaze.com/');
    });

    test('Complete Purchase Flow', async ({ page }) => {

        const loginPage = new LoginPage(page);
        const homePage = new HomePage(page);
        const productPage = new ProductPage(page);
        const cartPage = new CartPage(page);
        const checkoutPage = new CheckoutPage(page);

        // Login
        await loginPage.openLoginModal();
        await loginPage.loginTest('Adam', 'Adam123');

        // Product Selection
        await homePage.selectPhonesCategory();
        await homePage.openFirstProduct();

        // Add To Cart
        const productName = await productPage.getProductName();
        await productPage.clickAddToCart();

        // Go To Cart
        await homePage.goToCart();

        // Verify Product
        await cartPage.verifyProductAdded(productName);

        // Checkout
        await cartPage.clickPlaceOrder();

        await checkoutPage.fillOrderDetails();

        await checkoutPage.clickPurchase();

        // Final Validation
        await checkoutPage.verifyPurchaseSuccess();
    });
});
