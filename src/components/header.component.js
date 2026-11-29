class HeaderComponent {
  constructor(page) {
    this.cartLink = page.locator('.shopping_cart_link');
    this.cartBadge = page.locator('.shopping_cart_badge');
  }
  async openCart() { await this.cartLink.click(); }
}
module.exports = { HeaderComponent };