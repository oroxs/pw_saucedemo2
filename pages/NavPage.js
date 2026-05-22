import { BasePage } from './BasePage.js';

/**
 * NavPage - Page Object Model for SauceDemo Navigation and Menu
 * Contains all selectors and actions related to navigation
 */
export class NavPage extends BasePage {
  // Menu Selectors
  get menuButton() {
    return this.page.locator('#react-burger-menu-btn');
  }

  get menuContainer() {
    return this.page.locator('.bm-menu');
  }

  get menuAllItems() {
    return this.page.locator('#inventory_sidebar_link');
  }

  get menuAbout() {
    return this.page.locator('#about_sidebar_link');
  }

  get menuLogout() {
    return this.page.locator('#logout_sidebar_link');
  }

  get menuResetAppState() {
    return this.page.locator('#reset_sidebar_link');
  }

  get closeMenuButton() {
    return this.page.locator('.bm-cross-button');
  }

  get cartIcon() {
    return this.page.locator('.shopping_cart_link');
  }

  get cartBadge() {
    return this.page.locator('.shopping_cart_badge');
  }

  /**
   * Click menu button
   */
  async clickMenu() {
    await this.menuButton.click();
    await this.page.waitForTimeout(500);
  }

  /**
   * Click close menu
   */
  async closeMenu() {
    await this.closeMenuButton.click();
  }

  /**
   * Check if menu is open
   */
  async isMenuOpen() {
    return await this.menuContainer.isVisible();
  }

  /**
   * Click All Items
   */
  async clickAllItems() {
    await this.menuAllItems.click();
    await this.page.waitForLoadState('networkidle');
  }

  /**
   * Click About
   */
  async clickAbout() {
    await this.menuAbout.click();
    // About opens in new tab
    await this.page.waitForTimeout(1000);
  }

  /**
   * Click Logout
   */
  async clickLogout() {
    await this.menuLogout.click();
    await this.page.waitForLoadState('networkidle');
  }

  /**
   * Click Reset App State
   */
  async clickResetAppState() {
    await this.menuResetAppState.click();
    await this.page.waitForTimeout(500);
  }

  /**
   * Click cart icon
   */
  async clickCart() {
    await this.cartIcon.click();
    await this.page.waitForLoadState('networkidle');
  }

  /**
   * Get cart badge count
   */
  async getCartBadgeCount() {
    try {
      const badge = await this.cartBadge.textContent();
      return parseInt(badge) || 0;
    } catch {
      return 0;
    }
  }

  /**
   * Check if cart badge is visible
   */
  async isCartBadgeVisible() {
    return await this.cartBadge.isVisible();
  }
}
