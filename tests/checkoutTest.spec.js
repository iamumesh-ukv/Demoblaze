const { test } = require('@playwright/test');

const LoginPage = require('../pages/LoginPage');
const HomePage = require('../pages/HomePage');
const ProductPage = require('../pages/ProductPage');
const CartPage = require('../pages/CartPage');
const CheckoutPage = require('../pages/CheckoutPage');

test.describe('Checkout Module', () => {

    test.beforeEach(async ({ page }) => {
        await page.goto('https://www.demoblaze.com/');
    });

    test('Verify User Can Place Order', async ({ page }) => {

        const loginPage = new LoginPage(page);
        const homePage = new HomePage(page);
        const productPage = new ProductPage(page);
        const cartPage = new CartPage(page);
        const checkoutPage = new CheckoutPage(page);

        // Login
        await loginPage.openLoginModal();
        await loginPage.login('testuser', 'test123');

        // Product Selection
        await homePage.selectPhonesCategory();
        await homePage.openFirstProduct();

        // Add Product
        await productPage.clickAddToCart();

        // Go To Cart
        await homePage.goToCart();

        // Place Order
        await cartPage.clickPlaceOrder();

        // Fill Order Details
        await checkoutPage.fillOrderDetails();

        // Purchase
        await checkoutPage.clickPurchase();

        // Validation
        await checkoutPage.verifyPurchaseSuccess();
    });
});