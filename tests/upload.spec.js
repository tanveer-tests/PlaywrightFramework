const path = require('node:path');
const { test, expect } = require('../fixtures');

const SAMPLE_FILE = path.join(__dirname, '..', 'test-data', 'sample-upload.txt');

test.describe('File upload', () => {
  test('uploads a file through the hidden input', async ({ uploadPage }) => {
    await uploadPage.upload(SAMPLE_FILE);

    await expect(uploadPage.fileRows).toHaveCount(1);
    await expect(uploadPage.fileRows).toContainText('sample-upload.txt');
  });

  test('uploads multiple files and removes one', async ({ uploadPage }) => {
    // setInputFiles takes either paths or in-memory buffers, not a mix
    await uploadPage.upload([
      { name: 'first.csv', mimeType: 'text/csv', buffer: Buffer.from('id,name\n1,Test\n') },
      { name: 'second.json', mimeType: 'application/json', buffer: Buffer.from('{"ok":true}') },
    ]);
    await expect(uploadPage.fileRows).toHaveCount(2);

    await uploadPage.fileRows
      .filter({ hasText: 'first.csv' })
      .getByRole('button', { name: 'Remove' })
      .click();

    await expect(uploadPage.fileRows).toHaveCount(1);
    await expect(uploadPage.fileRows).toContainText('second.json');
  });
});
