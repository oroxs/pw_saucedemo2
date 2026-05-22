import { BasePage } from './BasePage.js';

/**
 * ProductsPage - Page Object Model for SauceDemo Products
 * Contains all selectors and actions related to product listing and details
 */
export class ProductsPage extends BasePage {
  // Product Listing Selectors
  get productList() {
    return this.page.locator('.inventory_list');
  }

  get productItems() {
    return this.page.locator('.inventory_item');
  }

  get productNames() {
    return this.page.locator('.inventory_item_name');
  }

  get productPrices() {
    return this.page.locator('.inventory_item_price');
  }

  get addToCartButtons() {
    return this.page.locator('button[name*="add-to-cart"]');
  }

  get removeFromCartButtons() {
    return this.page.locator('button[name*="remove-from-cart"]');
  }

  get sortDropdown() {
    return this.page.locator('[data-test="product_sort_container"]');
  }

  get pageTitle() {
    return this.page.locator('.title');
  }

  get cartBadge() {
    return this.page.locator('.shopping_cart_badge');
  }

  get cartLink() {
    return this.page.locator('a.shopping_cart_link');
  }

  get menuButton() {
    return this.page.locator('#react-burger-menu-btn');
  }

  // Product Details Selectors
  get productDetailsContainer() {
    return this.page.locator('.inventory_details');
  }

  get productDetailsName() {
    return this.page.locator('.inventory_details_name');
  }

  get productDetailsPrice() {
    return this.page.locator('.inventory_details_price');
  }

  get productDetailsDescription() {
    return this.page.locator('.inventory_details_desc');
  }

  get backButton() {
    return this.page.locator('button.back');
  }

  /**
   * Navigate to inventory page
   */
  async navigateToProducts() {
    await this.goto();
    await this.page.goto(this.baseURL + '/inventory.html');
    await this.page.waitForLoadState('networkidle');
  }

  /**
   * Get number of products displayed
   */
  async getProductCount() {
    return await this.productItems.count();
  }

  /**
   * Get product names
   */
  async getProductNames() {
    return await this.productNames.allTextContents();
  }

  /**
   * Get product prices
   */
  async getProductPrices() {
    return await this.productPrices.allTextContents();
  }

  /**
   * Get page title
   */
  async getPageTitle() {
    return await this.pageTitle.textContent();
  }

  /**
   * Click on a product by index
   * @param {number} index - Index of the product
   */
  async clickProductByIndex(index) {
    const products = await this.productItems;
    await products.nth(index).click();
  }

  /**
   * Click on a product by name
   * @param {string} productName - Name of the product
   */
  async clickProductByName(productName) {
    await this.page.locator(`text=${productName}`).first().click();
  }

  /**
   * Add product to cart by index
   * @param {number} index - Index of the product
   */
  async addToCartByIndex(index) {
    const buttons = this.addToCartButtons;
    await buttons.nth(index).click();
  }

  /**
   * Add product to cart by name
   * @param {string} productName - Name of the product
   */
  async addToCartByName(productName) {
    const product = this.page.locator(`.inventory_item:has-text("${productName}")`);
    const addButton = product.locator('button[name*="add-to-cart"]');
    await addButton.click();
  }

  /**
   * Remove product from cart by index
   * @param {number} index - Index of the product
   */
  async removeFromCartByIndex(index) {
    const buttons = this.removeFromCartButtons;
    await buttons.nth(index).click();
  }

  /**
   * Sort products by option
   * @param {string} sortOption - Sort option (name-asc, name-desc, price-asc, price-desc)
   */
  async sortProducts(sortOption) {
    await this.sortDropdown.selectOption(sortOption);
    await this.page.waitForTimeout(500);
  }

  /**
   * Get cart badge count
   */
  async getCartBadgeCount() {
    const badge = await this.cartBadge.textContent();
    return parseInt(badge) || 0;
  }

  /**
   * Click on cart
   */
  async clickCart() {
    await this.cartLink.click();
    await this.page.waitForLoadState('networkidle');
  }

  /**
   * Click on menu button
   */
  async clickMenu() {
    await this.menuButton.click();
  }

  /**
   * Check if product is visible in details page
   */
  async isProductDetailsVisible() {
    return await this.productDetailsContainer.isVisible();
  }

  /**
   * Get product details
   */
  async getProductDetails() {
    return {
      name: await this.productDetailsName.textContent(),
      price: await this.productDetailsPrice.textContent(),
      description: await this.productDetailsDescription.textContent()
    };
  }

  /**
   * Click back to products
   */
  async clickBackToProducts() {
    await this.backButton.click();
    await this.page.waitForLoadState('networkidle');
  }
}
