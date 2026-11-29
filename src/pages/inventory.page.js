const { BasePage } = require('../core/pages/base.page');
class InventoryPage extends BasePage {
  constructor(page) {
    super(page);
    this.title = page.locator('[data-test="title"]');
    this.items = page.locator('.inventory_item');
    this.sort = page.locator('[data-test="product-sort-container"]');
    this.cartLink = page.locator('.shopping_cart_link');
    this.cartBadge = page.locator('.shopping_cart_badge');
  }
  async getProductNames() { return this.items.locator('.inventory_item_name').allTextContents(); }
  async addProduct(slug) { await this.page.locator(`[data-test="add-to-cart-${slug}"]`).click(); }
  async removeProduct(slug) { await this.page.locator(`[data-test="remove-${slug}"]`).click(); }
  async sortBy(value) { await this.sort.selectOption(value); }
  async openProduct(name) { await this.items.filter({ hasText: name }).locator('.inventory_item_name').click(); }
  async openCart() { await this.cartLink.click(); }
}
module.exports = { InventoryPage };