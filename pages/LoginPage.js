import { BasePage } from './BasePage.js';

/**
 * LoginPage - Page Object Model for SauceDemo Login
 * Contains all selectors and actions related to login functionality
 */
export class LoginPage extends BasePage {
  // Selectors
  get usernameInput() {
    return this.page.locator('input[name="user-name"]');
  }

  get passwordInput() {
    return this.page.locator('input[name="password"]');
  }

  get loginButton() {
    return this.page.locator('input[name="login-button"]');
  }

  get errorMessage() {
    return this.page.locator('.error-message-container');
  }

  get errorMessageText() {
    return this.page.locator('[data-test="error"]');
  }

  get inventoryList() {
    return this.page.locator('.inventory_list');
  }

  /**
   * Navigate to login page
   */
  async navigateToLogin() {
    await this.goto();
    await this.page.waitForLoadState('networkidle');
  }

  /**
   * Enter username
   * @param {string} username - The username to enter
   */
  async enterUsername(username) {
    await this.usernameInput.fill(username);
  }

  /**
   * Enter password
   * @param {string} password - The password to enter
   */
  async enterPassword(password) {
    await this.passwordInput.fill(password);
  }

  /**
   * Click login button
   */
  async clickLoginButton() {
    await this.loginButton.click();
  }

  /**
   * Perform login action
   * @param {string} username - Username to use for login
   * @param {string} password - Password to use for login
   */
  async login(username, password) {
    await this.enterUsername(username);
    await this.enterPassword(password);
    await this.clickLoginButton();
  }

  /**
   * Check if login was successful
   * @returns {boolean} True if inventory list is visible
   */
  async isLoginSuccessful() {
    try {
      await this.page.waitForURL('**/inventory.html', { timeout: 5000 });
      return await this.inventoryList.isVisible();
    } catch {
      return false;
    }
  }

  /**
   * Check if error message is displayed
   * @returns {boolean} True if error message is visible
   */
  async isErrorMessageDisplayed() {
    try {
      return await this.errorMessageText.isVisible({ timeout: 3000 });
    } catch {
      return false;
    }
  }

  /**
   * Get error message text
   * @returns {string} The error message text
   */
  async getErrorMessageText() {
    if (await this.isErrorMessageDisplayed()) {
      return await this.errorMessageText.textContent();
    }
    return null;
  }

  /**
   * Check if user is locked out
   * @returns {boolean} True if error message contains "locked out"
   */
  async isUserLockedOut() {
    const errorText = await this.getErrorMessageText();
    return errorText && errorText.toLowerCase().includes('locked out');
  }

  /**
   * Check if credentials are invalid
   * @returns {boolean} True if error message is shown for invalid credentials
   */
  async isInvalidCredentials() {
    const errorText = await this.getErrorMessageText();
    return errorText && (
      errorText.toLowerCase().includes('user') || 
      errorText.toLowerCase().includes('password')
    );
  }
}
