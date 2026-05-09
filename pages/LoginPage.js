class LoginPage {

    constructor(page) {

        this.page = page;

        // Locators
        this.loginLink = page.locator("//a[@id='login2']");
        this.usernameInput = page.locator("//input[@id='loginusername']");
        this.passwordInput = page.locator("//input[@id='loginpassword']");
        this.loginButton = page.locator("//button[normalize-space()='Log in']");
    }

    async navigate() {

        await this.page.goto('https://www.demoblaze.com/', {
            waitUntil: 'domcontentloaded',
            timeout: 60000
        });

    }

    // Actions (Methods)
    async loginTest(email, password) {

        await this.loginLink.click();

        await this.usernameInput.fill(email);

        await this.passwordInput.fill(password);

        await this.loginButton.click();

    }

}

module.exports = LoginPage;