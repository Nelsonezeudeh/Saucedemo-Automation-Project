const { BasePage } = require('../core/pages/base.page');
class ProductDetailsPage extends BasePage {
  constructor(page) {
    super(page);
    this.name = page.locator('[data-test="inventory-item-name"]');
    this.description = page.locator('[data-test="inventory-item-desc"]');
    this.price = page.locator('[data-test="inventory-item-price"]');
    this.backButton = page.locator('[data-test="back-to-products"]');
  }
  async goBack() { await this.backButton.click(); }
}
module.exports = { ProductDetailsPage };