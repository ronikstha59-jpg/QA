import { expect, test } from '@playwright/test';
import { ContactPage } from '../../pageObject/contact.po.js';

const { randomUUID } = require('node:crypto');
const testData = require('../../Fixtures/contactFixture.json');

async function registerUser(page) {
    const userId = randomUUID();
    const user = {
        firstName: `${testData.newUser.firstName}${userId.slice(0, 8)}`,
        lastName: testData.newUser.lastName,
        email: `contact-${userId}@example.com`,
        password: testData.newUser.password,
    };

    await page.goto('/');
    await page.getByRole('button', { name: 'Sign up' }).click();
    await page.locator('#firstName').fill(user.firstName);
    await page.locator('#lastName').fill(user.lastName);
    await page.locator('#email').fill(user.email);
    await page.locator('#password').fill(user.password);
    await page.locator('#submit').click();
    await expect(page).toHaveURL(/contactList/);
}

function createContactData(contactId) {
    return {
        firstName: `${testData.contact.firstName}${contactId}`,
        lastName: testData.contact.lastName,
        birthdate: testData.contact.birthdate,
        email: `contact-${contactId}@example.com`,
        phone: testData.contact.phone,
        address: testData.contact.address,
        address2: testData.contact.address2,
        city: testData.contact.city,
        state: testData.contact.state,
        postalCode: testData.contact.postal,
        country: testData.contact.country,
    };
}

test('create a contact with every field and verify the details', async ({ page }) => {
    await registerUser(page);

    const contactData = createContactData(randomUUID().slice(0, 8));
    const contact = new ContactPage(page);

    await contact.addContact(contactData);
    await contact.openContactDetails(contactData);
    await contact.verifyContactDetails(contactData);
});

test('edit a contact first name', async ({ page }) => {
    await registerUser(page);

    const contactData = createContactData(randomUUID().slice(0, 8));
    const contact = new ContactPage(page);

    await contact.addContact(contactData);
    await contact.openContactDetails(contactData);

    const updatedContact = {
        ...contactData,
        firstName: `${contactData.firstName}Updated`,
    };
    await contact.editContact(updatedContact);
    await contact.verifyContactDetails(updatedContact);
});
