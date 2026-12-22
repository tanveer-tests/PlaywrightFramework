const { BasePage } = require('./BasePage');

class AuthPage extends BasePage {
  constructor(page) {
    super(page, 'auth');
    this.username = page.locator('#auth-username');
    this.password = page.locator('#auth-password');
    this.loginBtn = page.locator('#auth-login-btn');
    this.logoutBtn = page.locator('#auth-logout-btn');
    this.status = page.locator('#auth-status');
    this.protectedContent = page.getByTestId('protected-content');
    this.lockedPanel = page.getByTestId('locked-panel');
  }

  async login(username, password) {
    await this.username.fill(username);
    await this.password.fill(password);
    await this.loginBtn.click();
  }
}

module.exports = { AuthPage };
