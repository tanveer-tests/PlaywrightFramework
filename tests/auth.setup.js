const { test: setup, expect, AUTH_FILE, testUser } = require('../fixtures');

setup('log in once and save the session', async ({ authPage, page }) => {
  const { username, password } = testUser();
  await authPage.login(username, password);
  await expect(authPage.status).toHaveText('Logged in');
  await page.context().storageState({ path: AUTH_FILE });
});
