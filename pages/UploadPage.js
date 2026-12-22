const { BasePage } = require('./BasePage');

class UploadPage extends BasePage {
  constructor(page) {
    super(page, 'upload');
    this.fileInput = page.locator('#file-input');
    this.fileRows = page.getByTestId('file-row');
  }

  /** @param {Parameters<import('@playwright/test').Locator['setInputFiles']>[0]} files */
  async upload(files) {
    await this.fileInput.setInputFiles(files);
  }
}

module.exports = { UploadPage };
