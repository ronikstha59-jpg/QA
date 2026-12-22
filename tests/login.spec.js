import {test, expect} from '@playwright/test';
import {LoginPage} from '../pageObject/Login.po.js';

test.beforeEach(async ({page})=>{
    await page.goto('http://login');
});

test.describe('valid login test', () => {
    test("login using valid username and password", async ({page}) => {
        const login = new LoginPage(page);
        await login.login('username123@gmail.com', 'username');
        await login.verifyValidLogin();
    });
});

test.describe('invalid login test', () => {
    test("login using invalid username and password", async ({page}) => {
        const login = new LoginPage(page);
        await login.login('username', 'password');
        await login.verifyInvalidLogin();
    });
    test("login using invalid username and valid password", async ({page}) => {
        const login = new LoginPage(page);
        await login.login('username', 'password');
        await login.verifyInvalidLogin();
    });
    test("login using valid username and invalid password", async ({page}) => {
        const login = new LoginPage(page);
        await login.login('username', 'password');
        await login.verifyInvalidLogin();
    }); 
    test("login using empty username and password", async ({page}) => {
        const login = new LoginPage(page);
        await login.login('', '');
        await login.verifyInvalidLogin();
    });
    test("login using empty username and valid password", async ({page}) => {
        const login = new LoginPage(page);
        await login.login('', 'password');
        await login.verifyInvalidLogin();
    });
    test("login using valid username and empty password", async ({page}) => {
        const login = new LoginPage(page);
        await login.login('username', '');
        await login.verifyInvalidLogin();
    });
});