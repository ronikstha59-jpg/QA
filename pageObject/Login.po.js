const {expect} = require('@playwright/test');

exports.LoginPage = class LoginPage {
    constructor(page) {
        this.page = page;
        this.usernameInput ='#email';
        this.passwordInput ='//input[@placeholder="Password"]';
        this.loginButton = '//button[@type="submit"]';
        this.logout = '//button[@id="logout"]';
        this.loginValidation = '//p[contains(text(),"Invalid email or password")]';
        this.alertMessage = '//div[@class="alert alert-success"]';
    }

    async login(username, password) {
       await this.page.locator(this.usernameInput).fill(username);
       await this.page.locator(this.passwordInput).fill(password);
       await this.page.locator(this.loginButton).click();
    }

    async verifyValidLogin() {
        await expect(this.page.locator(this.alertMessage)).toBeVisible();
    }

    async verifyInvalidLogin() {
      await expect(this.page.locator(this.loginValidation)).toBeVisible();
      await expect(this.page.locator(this.loginValidation)).toHaveText('Invalid email or password');
    }
}