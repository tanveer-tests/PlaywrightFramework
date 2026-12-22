const { test, expect } = require('../fixtures');

test.describe('Dynamic content', () => {
  test('delayed load shows a spinner, then data with a regenerated id', async ({ dynamicPage }) => {
    await dynamicPage.loadBtn.click();
    await expect(dynamicPage.spinner).toBeVisible();
    await expect(dynamicPage.loadBtn).toBeDisabled();

    await expect(dynamicPage.result).toHaveText(
      /^Data loaded at .+ \(element id: row-[a-z0-9]+\)$/,
    );
    await expect(dynamicPage.spinner).toBeHidden();
    await expect(dynamicPage.loadBtn).toBeEnabled();
  });

  test('live counter keeps increasing', async ({ dynamicPage }) => {
    const start = Number(await dynamicPage.counter.textContent());

    // Polls instead of matching one exact value, which a 1s ticker could skip past
    await expect
      .poll(async () => Number(await dynamicPage.counter.textContent()))
      .toBeGreaterThanOrEqual(start + 2);
  });

  test('toggle shows and hides the details panel', async ({ dynamicPage }) => {
    await expect(dynamicPage.toggleBox).toBeHidden();

    await dynamicPage.toggleBtn.click();
    await expect(dynamicPage.toggleBox).toBeVisible();
    await expect(dynamicPage.toggleBtn).toHaveText('Hide details');

    await dynamicPage.toggleBtn.click();
    await expect(dynamicPage.toggleBox).toBeHidden();
    await expect(dynamicPage.toggleBtn).toHaveText('Show details');
  });
});
