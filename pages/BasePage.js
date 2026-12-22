const { expect } = require('@playwright/test');

/** Each lab section is a hash route (/lab/#<id>) whose <section id="<id>"> becomes visible. */
class BasePage {
  /**
   * @param {import('@playwright/test').Page} page
   * @param {string} sectionId
   */
  constructor(page, sectionId) {
    this.page = page;
    this.section = page.locator(`#${sectionId}`);
    this.sectionId = sectionId;
  }

  async goto() {
    await this.page.goto(`/lab/#${this.sectionId}`);
    await expect(this.section).toBeVisible();
  }
}

module.exports = { BasePage };
