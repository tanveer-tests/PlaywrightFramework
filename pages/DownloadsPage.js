const fs = require('node:fs/promises');
const { BasePage } = require('./BasePage');

class DownloadsPage extends BasePage {
  constructor(page) {
    super(page, 'downloads');
    this.staticLink = page.getByTestId('download-link');
    this.txtBtn = page.locator('#download-txt-btn');
    this.csvBtn = page.locator('#download-csv-btn');
    this.jsonBtn = page.locator('#download-json-btn');
    this.delayedBtn = page.locator('#download-delayed-btn');
    this.status = page.getByTestId('download-status');
  }

  /**
   * Clicks the trigger, waits for the download event, and returns its file name and text content.
   * @param {import('@playwright/test').Locator} trigger
   */
  async download(trigger) {
    const [download] = await Promise.all([this.page.waitForEvent('download'), trigger.click()]);
    return {
      name: download.suggestedFilename(),
      content: await fs.readFile(await download.path(), 'utf8'),
    };
  }
}

module.exports = { DownloadsPage };
