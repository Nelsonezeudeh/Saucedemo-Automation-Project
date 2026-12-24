const { test, expect } = require('../../../src/core/fixtures/base.fixture');
const { users } = require('../../../config/test-data');

test.describe('Inventory', () => {
  test.beforeEach(async ({ loginPage }) => {
    await loginPage.goto();
    await loginPage.loginAs(users.standard);
  });

  test('shows six products @smoke', async ({ inventoryPage }) => {
    await expect(inventoryPage.title).toHaveText('Products');
    await expect(inventoryPage.items).toHaveCount(6);
  });

  test('sorts products by price low to high', async ({ inventoryPage }) => {
    await inventoryPage.sortBy('lohi');
    const prices = await inventoryPage.page.locator('.inventory_item_price').allTextContents();
    const values = prices.map(value => Number(value.replace('$', '')));
    expect(values).toEqual([...values].sort((a, b) => a - b));
  });

  test('sorts products by name Z to A', async ({ inventoryPage }) => {
    await inventoryPage.sortBy('za');
    const names = await inventoryPage.getProductNames();
    expect(names).toEqual([...names].sort((a, b) => b.localeCompare(a)));
  });

  test('opens product details', async ({ inventoryPage, page }) => {
    await inventoryPage.openProduct('Sauce Labs Backpack');
    await expect(page.locator('[data-test="inventory-item-name"]')).toHaveText('Sauce Labs Backpack');
  });

  test('adds and removes a product', async ({ inventoryPage, header }) => {
    await inventoryPage.addProduct('sauce-labs-backpack');
    await expect(header.cartBadge).toHaveText('1');
    await inventoryPage.removeProduct('sauce-labs-backpack');
    await expect(header.cartBadge).toHaveCount(0);
  });
});