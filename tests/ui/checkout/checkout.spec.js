const { test, expect } = require('../../../src/core/fixtures/base.fixture');
const { users, checkout } = require('../../../config/test-data');

test.describe('Checkout', () => {
  test.beforeEach(async ({ loginPage, inventoryPage, cartPage }) => {
    await loginPage.goto();
    await loginPage.loginAs(users.standard);
    await inventoryPage.addProduct('sauce-labs-backpack');
    await inventoryPage.openCart();
    await cartPage.checkout();
  });

  test('requires customer details', async ({ checkoutPage }) => {
    await checkoutPage.continue();
    await expect(checkoutPage.errorMessage).toContainText('First Name is required');
  });

  test('completes a purchase @smoke', async ({ checkoutPage, checkoutOverviewPage, checkoutCompletePage, page }) => {
    await checkoutPage.enterDetails(checkout);
    await checkoutPage.continue();
    await expect(page).toHaveURL(/checkout-step-two\.html/);
    await expect(checkoutOverviewPage.items).toHaveCount(1);
    await checkoutOverviewPage.finish();
    await expect(page).toHaveURL(/checkout-complete\.html/);
    await expect(checkoutCompletePage.header).toHaveText('Thank you for your order!');
  });

  test('cancel returns to cart', async ({ checkoutPage, page }) => {
  await checkoutPage.cancel();
await expect(page).toHaveURL('https://www.saucedemo.com/cart.html');

});
});