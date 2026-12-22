const { BasePage } = require('./BasePage');

class TablesPage extends BasePage {
  constructor(page) {
    super(page, 'tables');
    this.search = page.locator('#table-search');
    this.addRowBtn = page.locator('#add-row-btn');
    this.body = page.locator('#table-body');
    this.rows = this.body.locator('tr[data-row-id]');
    this.pages = page.locator('#pagination button');
  }

  /** @param {'Name' | 'Role' | 'Status'} name */
  header(name) {
    return this.page.locator('#data-table th', { hasText: name });
  }

  /** @param {number} index 0 = Name, 1 = Role, 2 = Status */
  column(index) {
    return this.rows.locator(`td:nth-child(${index + 1})`);
  }

  async goToPage(n) {
    await this.pages.getByText(String(n), { exact: true }).click();
  }
}

module.exports = { TablesPage };
