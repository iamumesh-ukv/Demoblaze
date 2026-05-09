const { test, expect } = require('@playwright/test');
const RegisterPage = require('../pages/RegisterPage');

test.describe('Register Test', () => {

    test('Valid Registration', async ({ page }) => {

        test.setTimeout(60000);

        const registerPage = new RegisterPage(page);

        page.on('dialog', async dialog => {
            console.log(dialog.message());
            await dialog.accept();
        });

        await page.goto('https://www.demoblaze.com/', {
            waitUntil: 'domcontentloaded',
            timeout: 60000
        });

        const username = 'adam' + Date.now();
        const password = 'adam123';

        await registerPage.register(username, password);

    });

    
});