class LoginPage {

    constructor(page) {

        this.page = page;

        // Locators
        this.loginLink = page.locator("//a[@id='login2']");

        this.usernameInput = page.locator("//input[@id='loginusername']");

        this.passwordInput = page.locator("//input[@id='loginpassword']");

        this.loginButton = page.locator("//button[normalize-space()='Log in']");
    }

    // Navigate To Website
    async navigate() {

        await this.page.goto('https://www.demoblaze.com/', {
            waitUntil: 'domcontentloaded',
            timeout: 60000
        });
    }

    // Open Login Modal
    async openLoginModal() {

        await this.loginLink.waitFor({ state: 'visible' });

        await this.loginLink.click();
    }

    // Login Action
    async loginTest(email, password) {

        await this.usernameInput.fill(email);

        await this.passwordInput.fill(password);

        await this.loginButton.click();
    }

}

module.exports = LoginPage;