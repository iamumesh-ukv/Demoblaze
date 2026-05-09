const { test, expect } = require('@playwright/test');
const LoginPage = require('../pages/LoginPage');
const loginTestData = require('../test-data/loginTestData.json');

test.describe('Login Module', () => {

    test.setTimeout(60000);

    let loginPage;

    test.beforeEach(async ({ page }) => {

        loginPage = new LoginPage(page);

        await loginPage.navigate();

    });

    test('Verify Login with Valid Credentials', async ({ page }) => {

        await loginPage.loginTest(
            loginTestData.validUser.email,
            loginTestData.validUser.password
        );

        //verify logout link presence
        const logoutlink = await page.locator("//a[normalize-space()='Log out']");
        await expect(logoutlink).toBeVisible();

    });

    test('Verify Login with Invalid Credentials', async ({ page }) => {

        page.on('dialog', async dialog => {

            console.log(dialog.message());

            await dialog.accept();

        });

        await loginPage.loginTest(
            loginTestData.invalidUser.email,
            loginTestData.invalidUser.password
        );

    });

    test('Verify Login with Valid UserName and Invalid Password', async ({ page }) => {

        page.on('dialog', async dialog => {

            console.log(dialog.message());

            await dialog.accept();

        });

        await loginPage.loginTest(
            loginTestData.validUser.email,
            loginTestData.invalidUser.password
        );

    });

    test('Verify Login with Invalid UserName and Valid Password', async ({ page }) => {

        page.on('dialog', async dialog => {

            console.log(dialog.message());

            await dialog.accept();

        });

        await loginPage.loginTest(
            loginTestData.invalidUser.email,
            loginTestData.validUser.password
        );

    });
    

});
 