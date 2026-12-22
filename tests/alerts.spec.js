const { test, expect } = require('../fixtures');

test.describe('Native alerts', () => {
  test('alert() shows its message and can be accepted', async ({ alertsPage }) => {
    const message = await alertsPage.answerDialog(alertsPage.alertBtn);
    expect(message).toBe('This is a native alert.');
  });

  test('confirm() returns true when accepted', async ({ alertsPage }) => {
    const message = await alertsPage.answerDialog(alertsPage.confirmBtn, { accept: true });

    expect(message).toBe('Proceed with this action?');
    await expect(alertsPage.result).toHaveText('confirm() returned: true');
  });

  test('confirm() returns false when dismissed', async ({ alertsPage }) => {
    await alertsPage.answerDialog(alertsPage.confirmBtn, { accept: false });
    await expect(alertsPage.result).toHaveText('confirm() returned: false');
  });

  test('prompt() returns the typed text', async ({ alertsPage }) => {
    const message = await alertsPage.answerDialog(alertsPage.promptBtn, {
      promptText: 'hello from playwright',
    });

    expect(message).toBe('Type something:');
    await expect(alertsPage.result).toHaveText('prompt() returned: hello from playwright');
  });

  test('prompt() returns null when cancelled', async ({ alertsPage }) => {
    await alertsPage.answerDialog(alertsPage.promptBtn, { accept: false });
    await expect(alertsPage.result).toHaveText('prompt() returned: null (cancelled)');
  });
});
