import { BasePage } from './BasePage.js';

/**
 * CheckoutPage - Page Object Model for SauceDemo Checkout Process
 * Contains all selectors and actions related to checkout
 */
export class CheckoutPage extends BasePage {
  // Checkout Step 1 Selectors
  get firstNameInput() {
    return this.page.locator('input[name="firstName"]');
  }

  get lastNameInput() {
    return this.page.locator('input[name="lastName"]');
  }

  get postalCodeInput() {
    return this.page.locator('input[name="postalCode"]');
  }

  get continueButton() {
    return this.page.locator('input[name="continue"]');
  }

  get cancelButton() {
    return this.page.locator('button[name="cancel"]');
  }

  get errorMessage() {
    return this.page.locator('[data-test="error"]');
  }

  // Checkout Step 2 Selectors
  get orderSummary() {
    return this.page.locator('.summary_info');
  }

  get cartItems() {
    return this.page.locator('.cart_item');
  }

  get subtotal() {
    return this.page.locator('.summary_subtotal_label');
  }

  get tax() {
    return this.page.locator('.summary_tax_label');
  }

  get total() {
    return this.page.locator('.summary_total_label');
  }

  get finishButton() {
    return this.page.locator('button[name="finish"]');
  }

  // Success Page Selectors
  get successTitle() {
    return this.page.locator('.complete-header');
  }

  get successMessage() {
    return this.page.locator('.complete-text');
  }

  get backHomeButton() {
    return this.page.locator('button[name="back-to-products"]');
  }

  /**
   * Navigate to checkout page
   */
  async navigateToCheckout() {
    await this.page.goto(this.baseURL + '/checkout-step-one.html');
    await this.page.waitForLoadState('networkidle');
  }

  /**
   * Fill checkout form
   * @param {string} firstName - First name
   * @param {string} lastName - Last name
   * @param {string} postalCode - Postal code
   */
  async fillCheckoutForm(firstName, lastName, postalCode) {
    await this.firstNameInput.fill(firstName);
    await this.lastNameInput.fill(lastName);
    await this.postalCodeInput.fill(postalCode);
  }

  /**
   * Fill only first name
   * @param {string} firstName - First name
   */
  async fillFirstName(firstName) {
    await this.firstNameInput.fill(firstName);
  }

  /**
   * Fill only last name
   * @param {string} lastName - Last name
   */
  async fillLastName(lastName) {
    await this.lastNameInput.fill(lastName);
  }

  /**
   * Fill only postal code
   * @param {string} postalCode - Postal code
   */
  async fillPostalCode(postalCode) {
    await this.postalCodeInput.fill(postalCode);
  }

  /**
   * Click continue button
   */
  async clickContinue() {
    await this.continueButton.click();
    await this.page.waitForLoadState('networkidle');
  }

  /**
   * Click cancel button
   */
  async clickCancel() {
    await this.cancelButton.click();
    await this.page.waitForLoadState('networkidle');
  }

  /**
   * Get error message text
   */
  async getErrorMessage() {
    return await this.errorMessage.textContent();
  }

  /**
   * Check if error message is displayed
   */
  async isErrorMessageDisplayed() {
    return await this.errorMessage.isVisible();
  }

  /**
   * Get order summary items count
   */
  async getOrderItemsCount() {
    return await this.cartItems.count();
  }

  /**
   * Get all order items details
   */
  async getAllOrderItems() {
    const items = [];
    const count = await this.getOrderItemsCount();
    
    for (let i = 0; i < count; i++) {
      const item = this.cartItems.nth(i);
      items.push({
        name: await item.locator('.inventory_item_name').textContent(),
        price: await item.locator('.inventory_item_price').textContent(),
        quantity: await item.locator('.cart_quantity').textContent()
      });
    }
    return items;
  }

  /**
   * Get subtotal amount
   */
  async getSubtotal() {
    const text = await this.subtotal.textContent();
    return parseFloat(text.replace('$', ''));
  }

  /**
   * Get tax amount
   */
  async getTax() {
    const text = await this.tax.textContent();
    return parseFloat(text.replace('$', ''));
  }

  /**
   * Get total amount
   */
  async getTotal() {
    const text = await this.total.textContent();
    return parseFloat(text.replace('$', ''));
  }

  /**
   * Click finish button
   */
  async clickFinish() {
    await this.finishButton.click();
    await this.page.waitForLoadState('networkidle');
  }

  /**
   * Get success title
   */
  async getSuccessTitle() {
    return await this.successTitle.textContent();
  }

  /**
   * Get success message
   */
  async getSuccessMessage() {
    return await this.successMessage.textContent();
  }

  /**
   * Check if order was successful
   */
  async isOrderSuccessful() {
    return await this.successTitle.isVisible();
  }

  /**
   * Click back to home
   */
  async clickBackToHome() {
    await this.backHomeButton.click();
    await this.page.waitForLoadState('networkidle');
  }

  /**
   * Complete full checkout process
   * @param {string} firstName - First name
   * @param {string} lastName - Last name
   * @param {string} postalCode - Postal code
   */
  async completeCheckout(firstName, lastName, postalCode) {
    await this.fillCheckoutForm(firstName, lastName, postalCode);
    await this.clickContinue();
    await this.clickFinish();
  }
}
