const { Given, When, Then } = require('@cucumber/cucumber');
const { expect } = require('@playwright/test');
const { users } = require('../../config/test-data');

Given('I am logged in as a standard user', async function () {
  await this.loginPage.goto();
  await this.loginPage.loginAs(users.standard);
});

Then('I should see 6 products', async function () {
  await expect(this.inventoryPage.title).toHaveText('Products');
  await expect(this.inventoryPage.items).toHaveCount(6);
});

When('I sort products by price low to high', async function () {
  await this.inventoryPage.sortBy('lohi');
});

Then('products should be displayed in ascending price order', async function () {
  const prices = await this.page.locator('.inventory_item_price').allTextContents();

  const values = prices.map(price => Number(price.replace('$', '')));

  expect(values).toEqual([...values].sort((a, b) => a - b));
});

When('I sort products by name Z to A', async function () {
  await this.inventoryPage.sortBy('za');
});

Then('products should be displayed in descending name order', async function () {
  const names = await this.inventoryPage.getProductNames();

  expect(names).toEqual(
    [...names].sort((a, b) => b.localeCompare(a))
  );
});

When('I open the Sauce Labs Backpack product', async function () {
  await this.inventoryPage.openProduct('Sauce Labs Backpack');
});

Then('I should see the Sauce Labs Backpack details', async function () {
  await expect(
    this.page.locator('.inventory_details_name')
  ).toHaveText('Sauce Labs Backpack');
});

When('I add the Sauce Labs Backpack to the cart', async function () {
  await this.inventoryPage.addProduct('sauce-labs-backpack');
});

Then('the cart should show 1 item', async function () {
  await expect(this.inventoryPage.cartBadge).toHaveText('1');
});

When('I remove the Sauce Labs Backpack from the cart', async function () {
  await this.inventoryPage.removeProduct('sauce-labs-backpack');
});

Then('the cart should be empty', async function () {
  await expect(this.inventoryPage.cartBadge).toHaveCount(0);
});