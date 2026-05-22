import { BasePage } from './BasePage.js';

/**
 * CartPage - Page Object Model for SauceDemo Shopping Cart
 * Contains all selectors and actions related to shopping cart
 */
export class CartPage extends BasePage {
  // Cart Selectors
  get cartItems() {
    return this.page.locator('.cart_item');
  }

  get cartItemNames() {
    return this.page.locator('.inventory_item_name');
  }

  get cartItemPrices() {
    return this.page.locator('.inventory_item_price');
  }

  get cartItemQuantities() {
    return this.page.locator('.cart_quantity');
  }

  get removeButtons() {
    return this.page.locator('button[name*="remove"]');
  }

  get continueShoppingButton() {
    return this.page.locator('button[name="continue-shopping"]');
  }

  get checkoutButton() {
    return this.page.locator('button[name="checkout"]');
  }

  get cartPageTitle() {
    return this.page.locator('.title');
  }

  get cartBadge() {
    return this.page.locator('.shopping_cart_badge');
  }

  /**
   * Navigate to cart page
   */
  async navigateToCart() {
    await this.page.goto(this.baseURL + '/cart.html');
    await this.page.waitForLoadState('networkidle');
  }

  /**
   * Get number of items in cart
   */
  async getCartItemCount() {
    return await this.cartItems.count();
  }

  /**
   * Get all cart item details
   */
  async getAllCartItems() {
    const items = [];
    const count = await this.getCartItemCount();
    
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
   * Get cart item by index
   * @param {number} index - Index of the cart item
   */
  async getCartItemByIndex(index) {
    const item = this.cartItems.nth(index);
    return {
      name: await item.locator('.inventory_item_name').textContent(),
      price: await item.locator('.inventory_item_price').textContent(),
      quantity: await item.locator('.cart_quantity').textContent()
    };
  }

  /**
   * Remove item from cart by index
   * @param {number} index - Index of the item to remove
   */
  async removeItemByIndex(index) {
    const buttons = this.removeButtons;
    await buttons.nth(index).click();
  }

  /**
   * Remove item from cart by name
   * @param {string} itemName - Name of the item to remove
   */
  async removeItemByName(itemName) {
    const item = this.page.locator(`.cart_item:has-text("${itemName}")`);
    const removeButton = item.locator('button[name*="remove"]');
    await removeButton.click();
  }

  /**
   * Click continue shopping
   */
  async clickContinueShopping() {
    await this.continueShoppingButton.click();
    await this.page.waitForLoadState('networkidle');
  }

  /**
   * Click checkout
   */
  async clickCheckout() {
    await this.checkoutButton.click();
    await this.page.waitForLoadState('networkidle');
  }

  /**
   * Check if cart is empty
   */
  async isCartEmpty() {
    return await this.cartItems.count() === 0;
  }

  /**
   * Get page title
   */
  async getPageTitle() {
    return await this.cartPageTitle.textContent();
  }
}
