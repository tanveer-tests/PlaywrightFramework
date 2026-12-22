const { test, expect } = require('../fixtures');

test.describe('Iframe & Shadow DOM', () => {
  test('clicks a button inside the iframe', async ({ embeddedPage }) => {
    await embeddedPage.iframeBtn.click();
    await expect(embeddedPage.iframeResult).toHaveText('Clicked inside the iframe');
  });

  test('clicks a button inside the open shadow root', async ({ embeddedPage }) => {
    await embeddedPage.shadowBtn.click();
    await expect(embeddedPage.shadowResult).toHaveText(/^Clicked inside shadow DOM at /);
  });
});
