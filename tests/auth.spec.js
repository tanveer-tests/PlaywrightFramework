const { test, expect, AUTH_FILE, testUser } = require('../fixtures');

test.describe('Protected area - anonymous', () => {
  test('hides protected content without a token', async ({ authPage }) => {
    await expect(authPage.status).toHaveText('Not logged in');
    await expect(authPage.lockedPanel).toHaveText('Log in above to reveal this panel.');
  });

  test('logging in through the UI reveals protected content', async ({ authPage, page }) => {
    const { username, password } = testUser();
    await authPage.login(username, password);

    await expect(authPage.status).toHaveText('Logged in');
    await expect(authPage.protectedContent).toContainText('a token is present in localStorage');
    expect(await page.evaluate(() => localStorage.getItem('qa-lab-token'))).toBeTruthy();
  });
});

test.describe('Protected area - saved session', () => {
  test.use({ storageState: AUTH_FILE });

  test('opens already logged in from saved storage state', async ({ authPage }) => {
    await expect(authPage.status).toHaveText('Logged in');
    await expect(authPage.protectedContent).toContainText('a token is present in localStorage');
  });

  test('logging out removes the token and locks the panel', async ({ authPage, page }) => {
    await authPage.logoutBtn.click();

    await expect(authPage.status).toHaveText('Not logged in');
    await expect(authPage.lockedPanel).toBeVisible();
    expect(await page.evaluate(() => localStorage.getItem('qa-lab-token'))).toBeNull();
  });
});
