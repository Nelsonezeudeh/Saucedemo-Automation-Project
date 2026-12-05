const { Given, When, Then } = require('@cucumber/cucumber');
const { expect } = require('@playwright/test');
const { checkout } = require('../../config/test-data');

Given('I have added the Sauce Labs Backpack to my cart', async function () {
  await this.inventoryPage.addProduct('sauce-labs-backpack');
});

When('I proceed to checkout', async function () {
  await this.inventoryPage.openCart();
  await this.cartPage.checkout();
});

When('I enter valid customer information', async function () {
  await this.checkoutPage.enterDetails(checkout);
});

When('I continue to the order overview', async function () {
  await this.checkoutPage.continue();
});

Then('I should see the Sauce Labs Backpack in my order', async function () {
  await expect(this.checkoutOverviewPage.items).toHaveCount(1);
  await expect(this.checkoutOverviewPage.items).toContainText('Sauce Labs Backpack');
});

When('I finish the purchase', async function () {
  await this.checkoutOverviewPage.finish();
});

Then('I should see the order confirmation', async function () {
  await expect(this.checkoutCompletePage.header)
    .toHaveText('Thank you for your order!');
  await expect(this.checkoutCompletePage.message).toBeVisible();
});

Then('I should see a checkout error message', async function () {
  await expect(this.checkoutPage.errorMessage).toBeVisible();
});