
const { Given, When, Then } = require('@cucumber/cucumber');
const { expect } = require('@playwright/test');

Given('I am on the SauceDemo login page', async function () {
  await this.loginPage.goto();
});

When('I log in with valid credentials', async function () {
  await this.loginPage.login('standard_user', 'secret_sauce');
});

Then('I should see the inventory page', async function () {
  await expect(this.page).toHaveURL(/inventory/);
});

When('I log in with invalid credentials', async function () {
  await this.loginPage.login('invalid_user', 'wrong_password');
});

Then('I should see a login error message', async function () {
  await expect(this.loginPage.errorMessage).toBeVisible();
});
