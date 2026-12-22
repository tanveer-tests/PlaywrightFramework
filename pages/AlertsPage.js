const { BasePage } = require('./BasePage');

class AlertsPage extends BasePage {
  constructor(page) {
    super(page, 'alerts');
    this.alertBtn = page.locator('#trigger-alert');
    this.confirmBtn = page.locator('#trigger-confirm');
    this.promptBtn = page.locator('#trigger-prompt');
    this.result = page.locator('#alert-result');
  }

  /**
   * Clicks a button that opens a native dialog, answers it, and returns the dialog message.
   * @param {import('@playwright/test').Locator} button
   * @param {{accept?: boolean, promptText?: string}} [answer]
   */
  async answerDialog(button, { accept = true, promptText } = {}) {
    let message;
    this.page.once('dialog', (dialog) => {
      message = dialog.message();
      return accept ? dialog.accept(promptText) : dialog.dismiss();
    });
    await button.click();
    return message;
  }
}

module.exports = { AlertsPage };
