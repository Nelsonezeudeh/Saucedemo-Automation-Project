const { test, expect } = require('../../../src/core/fixtures/base.fixture');
const { users } = require('../../../config/test-data');

test('side menu navigates to All Items and supports logout', async ({ loginPage, sideMenu, page }) => {
  await loginPage.goto();
  await loginPage.loginAs(users.standard);
  await sideMenu.goToAllItems();
  await expect(page).toHaveURL(/inventory\.html/);
  await sideMenu.logout();
  await expect(loginPage.loginButton).toBeVisible();
});