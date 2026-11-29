const { test, expect } = require('../../../src/core/fixtures/base.fixture');
const { users } = require('../../../config/test-data');

test('user can log out @smoke', async ({ loginPage, sideMenu, page }) => {
  await loginPage.goto();
  await loginPage.loginAs(users.standard);
  await sideMenu.logout();
  await expect(page).toHaveURL(/saucedemo\.com\/?$/);
  await expect(loginPage.loginButton).toBeVisible();
});