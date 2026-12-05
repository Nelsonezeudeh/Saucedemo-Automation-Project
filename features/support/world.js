const { setWorldConstructor } = require('@cucumber/cucumber');

class CustomWorld {
  constructor() {
    this.browser = null;
    this.context = null;
    this.page = null;

    // Page Objects
    this.loginPage = null;
    this.inventoryPage = null;
    this.cartPage = null;
    this.checkoutPage = null;
    this.checkoutOverviewPage = null;
    this.checkoutCompletePage = null;
  }
}

setWorldConstructor(CustomWorld);