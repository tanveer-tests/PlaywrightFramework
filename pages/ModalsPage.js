const { BasePage } = require('./BasePage');

class ModalsPage extends BasePage {
  constructor(page) {
    super(page, 'modals');
    this.openConfirmBtn = page.locator('#open-confirm-modal');
    this.openFormBtn = page.locator('#open-form-modal');
    this.confirmModal = page.locator('#confirm-modal');
    this.confirmYes = page.locator('#confirm-modal-yes');
    this.confirmNo = page.locator('#confirm-modal-no');
    this.formModal = page.locator('#form-modal');
    this.noteInput = page.locator('#modal-note');
    this.saveBtn = page.locator('#form-modal-save');
    this.closeBtn = page.locator('#form-modal-close');
    // Modal actions write their outcome here (element lives in the alerts section)
    this.result = page.locator('#alert-result');
  }
}

module.exports = { ModalsPage };
