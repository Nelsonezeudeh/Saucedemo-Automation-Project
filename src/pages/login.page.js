const { BasePage } = require('../core/pages/base.page');
class LoginPage extends BasePage {
  constructor(page) {
    super(page);
    this.username = page.locator('[data-test="username"]');
    this.password = page.locator('[data-test="password"]');
    this.loginButton = page.locator('[data-test="login-button"]');
    this.errorMessage = page.locator('[data-test="error"]');
  }
  async goto() { await this.open('/'); }
  async login(username, password) {
    await this.username.fill(username);
    await this.password.fill(password);
    await this.loginButton.click();
  }
  async loginAs(user) { await this.login(user.username, user.password); }
}
module.exports = { LoginPage };