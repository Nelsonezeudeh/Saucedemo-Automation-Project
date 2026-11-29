const { test: base, expect } = require('@playwright/test');
const { LoginPage } = require('../../pages/login.page');
const { InventoryPage } = require('../../pages/inventory.page');
const { CartPage } = require('../../pages/cart.page');
const { CheckoutPage } = require('../../pages/checkout.page');
const { CheckoutOverviewPage } = require('../../pages/checkout-overview.page');
const { CheckoutCompletePage } = require('../../pages/checkout-complete.page');
const { HeaderComponent } = require('../../components/header.component');
const { SideMenuComponent } = require('../../components/side-menu.component');
const { users } = require('../../../config/test-data');

const test = base.extend({
  loginPage: async ({ page }, use) => use(new LoginPage(page)),
  inventoryPage: async ({ page }, use) => use(new InventoryPage(page)),
  cartPage: async ({ page }, use) => use(new CartPage(page)),
  checkoutPage: async ({ page }, use) => use(new CheckoutPage(page)),
  checkoutOverviewPage: async ({ page }, use) => use(new CheckoutOverviewPage(page)),
  checkoutCompletePage: async ({ page }, use) => use(new CheckoutCompletePage(page)),
  header: async ({ page }, use) => use(new HeaderComponent(page)),
  sideMenu: async ({ page }, use) => use(new SideMenuComponent(page)),
  standardUser: async ({}, use) => use(users.standard)
});
module.exports = { test, expect };