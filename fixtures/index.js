const base = require('@playwright/test');
const { FormsPage } = require('../pages/FormsPage');
const { AuthPage } = require('../pages/AuthPage');
const { TablesPage } = require('../pages/TablesPage');
const { ModalsPage } = require('../pages/ModalsPage');
const { AlertsPage } = require('../pages/AlertsPage');
const { EmbeddedPage } = require('../pages/EmbeddedPage');
const { UploadPage } = require('../pages/UploadPage');
const { DownloadsPage } = require('../pages/DownloadsPage');
const { DynamicPage } = require('../pages/DynamicPage');

/** Saved login state produced by tests/auth.setup.js */
const AUTH_FILE = '.auth/user.json';

/** Each fixture opens its section, so a test starts on the right page. */
const section =
  (PageClass) =>
  async ({ page }, use) => {
    const pageObject = new PageClass(page);
    await pageObject.goto();
    await use(pageObject);
  };

const test = base.test.extend({
  formsPage: section(FormsPage),
  authPage: section(AuthPage),
  tablesPage: section(TablesPage),
  modalsPage: section(ModalsPage),
  alertsPage: section(AlertsPage),
  embeddedPage: section(EmbeddedPage),
  uploadPage: section(UploadPage),
  downloadsPage: section(DownloadsPage),
  dynamicPage: section(DynamicPage),
});

/** Synthetic credentials from .env / CI env. Fails loudly instead of running with blanks. */
function testUser() {
  const { TEST_USERNAME: username, TEST_PASSWORD: password } = process.env;
  if (!username || !password) {
    throw new Error('Set TEST_USERNAME and TEST_PASSWORD in .env (see .env.example)');
  }
  return { username, password };
}

module.exports = { test, expect: base.expect, AUTH_FILE, testUser };
