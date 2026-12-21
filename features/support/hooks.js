
require('dotenv').config();

const { Before, After } = require('@cucumber/cucumber');
const { chromium } = require('@playwright/test');
const { LoginPage } = require('../../src/pages/login.page');
const { InventoryPage } = require('../../src/pages/inventory.page');
const { CartPage } = require('../../src/pages/cart.page');
const { CheckoutPage } = require('../../src/pages/checkout.page');
const { CheckoutOverviewPage } = require('../../src/pages/checkout-overview.page');
const { CheckoutCompletePage } = require('../../src/pages/checkout-complete.page');




Before({ timeout: 30000 }, async function () {
  this.browser = await chromium.launch({
    channel: 'chrome',
    headless: true
  });

  this.context = await this.browser.newContext({
    baseURL: process.env.BASE_URL || 'https://www.saucedemo.com'
  });

  this.page = await this.context.newPage();

  this.loginPage = new LoginPage(this.page);
  this.inventoryPage = new InventoryPage(this.page);
this.cartPage = new CartPage(this.page);
this.checkoutPage = new CheckoutPage(this.page);
this.checkoutOverviewPage = new CheckoutOverviewPage(this.page);
this.checkoutCompletePage = new CheckoutCompletePage(this.page);
});

After(async function () {
  if (this.context) {
    await this.context.close();
  }

  if (this.browser) {
    await this.browser.close();
  }
});
