const { test, expect } = require('../../../src/core/fixtures/base.fixture');
const { users } = require('../../../config/test-data');

test.describe('Cart', () => {
  test.beforeEach(async ({ loginPage, inventoryPage }) => {
    await loginPage.goto();
    await loginPage.loginAs(users.standard);
    await inventoryPage.addProduct('sauce-labs-backpack');
    await inventoryPage.openCart();
  });

  test('shows selected product', async ({ cartPage }) => {
    await expect(cartPage.items).toHaveCount(1);
    await expect(cartPage.items).toContainText('Sauce Labs Backpack');
  });

  test('removes product', async ({ cartPage }) => {
    await cartPage.removeProduct('sauce-labs-backpack');
    await expect(cartPage.items).toHaveCount(0);
  });

  test('continue shopping returns to inventory', async ({ cartPage, page }) => {
    await cartPage.continueShopping();
    await expect(page).toHaveURL(/inventory\.html/);
  });
});