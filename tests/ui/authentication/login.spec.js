const { test, expect } = require('../../../src/core/fixtures/base.fixture');
const { users } = require('../../../config/test-data');

test.describe('Authentication', () => {
  test.beforeEach(async ({ loginPage }) => loginPage.goto());

  test('standard user logs in successfully @smoke', async ({ loginPage, page }) => {
    await loginPage.loginAs(users.standard);
    await expect(page).toHaveURL(/inventory\.html/);
    await expect(page.locator('[data-test="title"]')).toHaveText('Products');
  });

  test('locked out user is rejected', async ({ loginPage }) => {
    await loginPage.loginAs(users.lockedOut);
    await expect(loginPage.errorMessage).toContainText('locked out');
  });

  test('invalid credentials are rejected @regression', async ({ loginPage }) => {
    await loginPage.loginAs(users.invalid);
    await expect(loginPage.errorMessage).toContainText('Username and password do not match');
  });

  test('empty username is rejected', async ({ loginPage }) => {
    await loginPage.login('', users.standard.password);
    await expect(loginPage.errorMessage).toContainText('Username is required');
  });

  test('empty password is rejected', async ({ loginPage }) => {
    await loginPage.login(users.standard.username, '');
    await expect(loginPage.errorMessage).toContainText('Password is required');
  });
});