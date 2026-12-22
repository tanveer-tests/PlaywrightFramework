const { BasePage } = require('./BasePage');

class FormsPage extends BasePage {
  constructor(page) {
    super(page, 'forms');
    this.loginUsername = page.locator('#login-username');
    this.loginPassword = page.locator('#login-password');
    this.loginSubmit = page.locator('#login-form').getByRole('button', { name: 'Log in' });
    this.loginError = page.locator('#login-error');
    this.loginSuccess = page.getByTestId('login-success');

    this.regFirst = page.locator('#reg-first');
    this.regLast = page.locator('#reg-last');
    this.regEmail = page.locator('#reg-email');
    this.regEmailError = page.locator('#reg-email-error');
    this.regCountry = page.locator('#reg-country');
    this.regSubscribe = page.locator('#reg-subscribe');
    this.regBio = page.locator('#reg-bio');
    this.regSubmit = page.locator('#register-form').getByRole('button', { name: 'Create account' });
    this.regSuccess = page.getByTestId('register-success');

    this.disabledInput = page.locator('#state-disabled');
    this.toggleDisabledBtn = page.locator('#toggle-disabled-btn');
    this.disabledStatus = page.getByTestId('state-disabled-status');
  }

  async login(username, password) {
    await this.loginUsername.fill(username);
    await this.loginPassword.fill(password);
    await this.loginSubmit.click();
  }

  /** @param {{first: string, last: string, email: string, country: string, experience: string, subscribe?: boolean, bio?: string}} user */
  async register(user) {
    await this.regFirst.fill(user.first);
    await this.regLast.fill(user.last);
    await this.regEmail.fill(user.email);
    await this.regCountry.selectOption(user.country);
    await this.page.locator(`input[name="experience"][value="${user.experience}"]`).check();
    if (user.subscribe) await this.regSubscribe.check();
    if (user.bio) await this.regBio.fill(user.bio);
    await this.regSubmit.click();
  }
}

module.exports = { FormsPage };
