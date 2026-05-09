class RegisterPage {
    constructor(page) {
        this.page = page;

        // Locators (better to use locator API instead of raw XPath)
        this.registerLink = page.locator('#signin2');
        this.usernameInput = page.locator('#sign-username');
        this.passwordInput = page.locator('#sign-password');
        this.registerButton = page.locator("button:has-text('Sign up')");
    }

    // Actions
    async openRegisterPopup() {
        await this.registerLink.click();
        await this.usernameInput.waitFor(); // wait for modal
    }

    async enterUsername(username) {
        await this.usernameInput.fill(username);
    }

    async enterPassword(password) {
        await this.passwordInput.fill(password);
    }

    async clickRegisterButton() {
        await this.registerButton.click();
    }

    async register(username, password) {
        await this.openRegisterPopup();
        await this.enterUsername(username);
        await this.enterPassword(password);
        await this.clickRegisterButton();
    }
}

module.exports = RegisterPage;