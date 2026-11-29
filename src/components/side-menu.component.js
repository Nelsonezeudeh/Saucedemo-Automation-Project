class SideMenuComponent {
  constructor(page) {
    this.page = page;
    this.openButton = page.locator('#react-burger-menu-btn');
    this.menu = page.locator('.bm-menu');
    this.allItems = page.locator('[data-test="inventory-sidebar-link"]');
    this.logoutLink = page.locator('[data-test="logout-sidebar-link"]');
    this.resetLink = page.locator('[data-test="reset-sidebar-link"]');
  }
  async open() {
    await this.openButton.click();
    await this.menu.waitFor({ state: 'visible' });
  }
  async logout() { await this.open(); await this.logoutLink.click(); }
  async goToAllItems() { await this.open(); await this.allItems.click(); }
  async resetAppState() { await this.open(); await this.resetLink.click(); }
}
module.exports = { SideMenuComponent };