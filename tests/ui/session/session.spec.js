const { test, expect } = require('../../../src/core/fixtures/base.fixture');
const { users } = require('../../../config/test-data');

test('inventory is not accessible after logout', async ({ loginPage, sideMenu, page }) => {
  await loginPage.goto();
  await loginPage.loginAs(users.standard);
  await sideMenu.logout();
  await page.goto('/inventory.html');
  await expect(page).toHaveURL(/saucedemo\.com\/?$/);
  await expect(loginPage.loginButton).toBeVisible();
});