const { BasePage } = require('../core/pages/base.page');
class CartPage extends BasePage {
  constructor(page) {
    super(page);
    this.items = page.locator('.cart_item');
    this.continueButton = page.locator('[data-test="continue-shopping"]');
    this.checkoutButton = page.locator('[data-test="checkout"]');
  }
  async removeProduct(slug) { await this.page.locator(`[data-test="remove-${slug}"]`).click(); }
  async continueShopping() { await this.continueButton.click(); }
  async checkout() { await this.checkoutButton.click(); }
}
module.exports = { CartPage };