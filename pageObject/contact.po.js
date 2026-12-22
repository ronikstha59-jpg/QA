const { expect } = require('@playwright/test');

exports.ContactPage = class ContactPage {
    constructor(page) {
        this.page = page;
        this.logoutButton = '//button[text()="Logout"]';
        this.addContactButton = '//button[text()="Add a New Contact"]';
        this.firstNameInput = '#firstName';
        this.lastNameInput = '#lastName';
        this.birthdateInput = '#birthdate';
        this.emailInput = '#email';
        this.phoneInput = '#phone';
        this.addressInput = '#street1';
        this.address2Input = '#street2';
        this.cityInput = '#city';
        this.stateInput = '#stateProvince';
        this.postalCodeInput = '#postalCode';
        this.countryInput = '#country';
        this.submitButton = '//button[@type="submit"]';
    }

    async addContact(contact) {
        await this.page.locator(this.addContactButton).click();
        await this.page.locator(this.firstNameInput).fill(contact.firstName);
        await this.page.locator(this.lastNameInput).fill(contact.lastName);
        await this.page.locator(this.birthdateInput).fill(contact.birthdate);
        await this.page.locator(this.emailInput).fill(contact.email);
        await this.page.locator(this.phoneInput).fill(contact.phone);
        await this.page.locator(this.addressInput).fill(contact.address);
        await this.page.locator(this.address2Input).fill(contact.address2);
        await this.page.locator(this.cityInput).fill(contact.city);
        await this.page.locator(this.stateInput).fill(contact.state);
        await this.page.locator(this.postalCodeInput).fill(contact.postalCode);
        await this.page.locator(this.countryInput).fill(contact.country);
        await expect(this.page.locator(this.firstNameInput)).toHaveValue(contact.firstName);
        await this.page.locator(this.submitButton).click();
    }

    async openContactDetails(contact) {
        await this.page.getByRole('row').filter({
            hasText: `${contact.firstName}`,
        }).click();
    }

    async editContact(contact) {
        await this.page.getByRole('button', { name: 'Edit Contact' }).click();
        await this.page.locator(this.firstNameInput).fill(contact.firstName);
        await this.page.locator(this.lastNameInput).fill(contact.lastName);
        await this.page.locator(this.birthdateInput).fill(contact.birthdate);
        await this.page.locator(this.emailInput).fill(contact.email);
        await this.page.locator(this.phoneInput).fill(contact.phone);
        await this.page.locator(this.addressInput).fill(contact.address);
        await this.page.locator(this.address2Input).fill(contact.address2);
        await this.page.locator(this.cityInput).fill(contact.city);
        await this.page.locator(this.stateInput).fill(contact.state);
        await this.page.locator(this.postalCodeInput).fill(contact.postalCode);
        await this.page.locator(this.countryInput).fill(contact.country);
        await expect(this.page.locator(this.firstNameInput)).toHaveValue(contact.firstName);
        await this.page.locator(this.submitButton).click();
    }

    async verifyContactDetails(contact) {
        for (const value of Object.values(contact)) {
            await expect(this.page.locator('body')).toContainText(value);
        }
    }

    async logout() {
        await this.page.locator(this.logoutButton).click();
    }
};