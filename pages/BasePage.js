/**
 * BasePage - Base class for all page objects
 * Provides common utilities and locators for all pages
 */
export class BasePage {
  constructor(page) {
    this.page = page;
    this.baseURL = 'https://www.saucedemo.com';
  }

  /**
   * Navigate to the base URL
   */
  async goto() {
    await this.page.goto(this.baseURL);
  }

  /**
   * Get page title
   */
  async getTitle() {
    return await this.page.title();
  }

  /**
   * Take a snapshot of the current page
   */
  async takeSnapshot() {
    return await this.page.screenshot({ fullPage: true });
  }

  /**
   * Wait for URL to match pattern
   */
  async waitForNavigation(urlPattern) {
    await this.page.waitForURL(urlPattern);
  }

  /**
   * Check if element is visible
   */
  async isElementVisible(selector) {
    return await this.page.locator(selector).isVisible();
  }

  /**
   * Get element text content
   */
  async getElementText(selector) {
    return await this.page.locator(selector).textContent();
  }
}
