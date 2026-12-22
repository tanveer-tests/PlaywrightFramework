const { test, expect } = require('../fixtures');

// Seed data from the app: 12 people, 5 rows per page
test.describe('Tables', () => {
  test('shows the first 5 of 12 rows across 3 pages', async ({ tablesPage }) => {
    await expect(tablesPage.rows).toHaveCount(5);
    await expect(tablesPage.pages).toHaveText(['1', '2', '3']);
  });

  test('filters rows by name, case-insensitively', async ({ tablesPage }) => {
    await tablesPage.search.fill('CHEN');
    await expect(tablesPage.column(0)).toHaveText(['Chen Wei']);

    await tablesPage.search.fill('no-such-person');
    await expect(tablesPage.rows).toHaveCount(0);
    await expect(tablesPage.body).toHaveText('No matching rows.');
  });

  test('sorts by role ascending, then descending', async ({ tablesPage }) => {
    await tablesPage.header('Role').click();
    await expect(tablesPage.column(1).first()).toHaveText('Automation Lead');
    await expect(tablesPage.header('Role')).toContainText('▲');

    await tablesPage.header('Role').click();
    await expect(tablesPage.column(1).first()).toHaveText('Test Manager');
    await expect(tablesPage.header('Role')).toContainText('▼');
  });

  test('paginates to the last page', async ({ tablesPage }) => {
    await tablesPage.goToPage(3);
    await expect(tablesPage.column(0)).toHaveText(['Karan Mehta', 'Lena Schmidt']);
  });

  test('adds a new active row', async ({ tablesPage }) => {
    await tablesPage.addRowBtn.click();
    await tablesPage.goToPage(3);

    await expect(tablesPage.rows).toHaveCount(3);
    await expect(tablesPage.column(2).last()).toHaveText('Active');
  });
});
