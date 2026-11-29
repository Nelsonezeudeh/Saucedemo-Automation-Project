const { BasePage } = require('../core/pages/base.page');
class CheckoutPage extends BasePage {
  constructor(page) {
    super(page);
    this.firstName = page.locator('[data-test="firstName"]');
    this.lastName = page.locator('[data-test="lastName"]');
    this.postalCode = page.locator('[data-test="postalCode"]');
    this.continueButton = page.locator('[data-test="continue"]');
    this.cancelButton = page.locator('[data-test="cancel"]');
    this.errorMessage = page.locator('[data-test="error"]');
  }
  async enterDetails(data) {
    await this.firstName.fill(data.firstName);
    await this.lastName.fill(data.lastName);
    await this.postalCode.fill(data.postalCode);
  }
  async continue() { await this.continueButton.click(); }
  async cancel() { await this.cancelButton.click(); }
}
module.exports = { CheckoutPage };