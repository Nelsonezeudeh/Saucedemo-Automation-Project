const { BasePage } = require('../core/pages/base.page');
class CheckoutOverviewPage extends BasePage {
  constructor(page) {
    super(page);
    this.items = page.locator('.cart_item');
    this.subtotal = page.locator('[data-test="subtotal-label"]');
    this.tax = page.locator('[data-test="tax-label"]');
    this.total = page.locator('[data-test="total-label"]');
    this.finishButton = page.locator('[data-test="finish"]');
    this.cancelButton = page.locator('[data-test="cancel"]');
  }
  async finish() { await this.finishButton.click(); }
  async cancel() { await this.cancelButton.click(); }
}
module.exports = { CheckoutOverviewPage };