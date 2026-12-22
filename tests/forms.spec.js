const { test, expect, testUser } = require('../fixtures');

test.describe('Forms & validation', () => {
  test('login rejects too-short credentials', async ({ formsPage }) => {
    await formsPage.login('ab', '12345');

    await expect(formsPage.loginError).toHaveText(
      'Username must be 3+ characters and password 6+ characters.',
    );
    await expect(formsPage.loginSuccess).toBeHidden();
  });

  test('login succeeds with valid credentials', async ({ formsPage }) => {
    const { username, password } = testUser();
    await formsPage.login(username, password);

    await expect(formsPage.loginSuccess).toBeVisible();
    await expect(formsPage.loginError).toBeHidden();
  });

  test('registration shows an error for an email the app rejects', async ({ formsPage }) => {
    // Passes the browser's type=email check but fails the app's regex (no dot in domain)
    await formsPage.register({
      first: 'Test',
      last: 'User',
      email: 'test.user@localhost',
      country: 'in',
      experience: 'beginner',
    });

    await expect(formsPage.regEmailError).toBeVisible();
    await expect(formsPage.regSuccess).toBeHidden();
  });

  test('registration succeeds with a complete, valid form', async ({ formsPage }) => {
    await formsPage.register({
      first: 'Test',
      last: 'User',
      email: 'test.user@example.com',
      country: 'uk',
      experience: 'advanced',
      subscribe: true,
      bio: 'Synthetic profile for automation.',
    });

    await expect(formsPage.regSuccess).toBeVisible();
    await expect(formsPage.regEmailError).toBeHidden();
  });

  test('disabled field becomes editable after enabling it', async ({ formsPage }) => {
    await expect(formsPage.disabledInput).toBeDisabled();

    await formsPage.toggleDisabledBtn.click();

    await expect(formsPage.disabledInput).toBeEnabled();
    await expect(formsPage.disabledStatus).toHaveText('State: enabled');
    await formsPage.disabledInput.fill('Now editable');
    await expect(formsPage.disabledInput).toHaveValue('Now editable');
  });
});
