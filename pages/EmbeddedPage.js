const { BasePage } = require('./BasePage');

class EmbeddedPage extends BasePage {
  constructor(page) {
    super(page, 'embedded');
    const frame = page.locator('#practice-iframe').contentFrame();
    this.iframeBtn = frame.locator('#iframe-btn');
    this.iframeResult = frame.locator('#iframe-result');
    // Playwright CSS/test-id locators pierce open shadow roots
    this.shadowBtn = page.getByTestId('shadow-btn');
    this.shadowResult = page.getByTestId('shadow-result');
  }
}

module.exports = { EmbeddedPage };
