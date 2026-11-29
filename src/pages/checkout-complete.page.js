const { BasePage } = require('../core/pages/base.page');
class CheckoutCompletePage extends BasePage {
  constructor(page) {
    super(page);
    this.header = page.locator('[data-test="complete-header"]');
    this.message = page.locator('[data-test="complete-text"]');
    this.backHomeButton = page.locator('[data-test="back-to-products"]');
  }
  async backHome() { await this.backHomeButton.click(); }
}
module.exports = { CheckoutCompletePage };