
const { expect } = require('@playwright/test');

class SideMenuComponent {
  constructor(page) {
    this.page = page;

    this.openButton = page.locator('#react-burger-menu-btn');
    this.closeButton = page.locator('#react-burger-cross-btn');

    this.menu = page.locator('.bm-menu');
    this.openMenuWrapper = page.locator('.bm-menu-wrap[aria-hidden="false"]');
    this.allItems = page.locator('[data-test="inventory-sidebar-link"]');
    this.logoutLink = page.locator('[data-test="logout-sidebar-link"]');
    this.resetLink = page.locator('[data-test="reset-sidebar-link"]');
  }

  async open() {
  if (!(await this.openMenuWrapper.isVisible())) {
    await this.openButton.click();
    await this.openMenuWrapper.waitFor({ state: 'visible' });
  }

  await expect(this.allItems).toBeInViewport();
}

  async close() {
    if (await this.closeButton.isVisible()) {
      await this.closeButton.click();
      await this.openButton.waitFor({ state: 'visible' });
    }
  }

  async goToAllItems() {
    await this.open();
    await this.allItems.click();
  }

  
async logout() {
  await this.open();

  await this.logoutLink.waitFor({ state: 'visible' });
  await this.logoutLink.scrollIntoViewIfNeeded();
  await this.logoutLink.click();
}

}

module.exports = { SideMenuComponent };
