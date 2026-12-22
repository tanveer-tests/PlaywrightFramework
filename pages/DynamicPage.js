const { BasePage } = require('./BasePage');

class DynamicPage extends BasePage {
  constructor(page) {
    super(page, 'dynamic');
    this.loadBtn = page.locator('#load-data-btn');
    this.spinner = page.locator('#load-spinner');
    this.result = page.getByTestId('dynamic-result'); // id changes on every load
    this.counter = page.getByTestId('live-counter');
    this.toggleBtn = page.locator('#toggle-btn');
    this.toggleBox = page.getByTestId('toggle-box');
  }
}

module.exports = { DynamicPage };
