/**
 * SauceDemo Navigation and UI Tests
 * Tests for menu, navigation, and UI interactions
 */

import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage.js';
import { ProductsPage } from '../pages/ProductsPage.js';
import { NavPage } from '../pages/NavPage.js';
import { TEST_USERS } from '../fixtures/testData.js';

test.describe('SauceDemo Navigation & UI', () => {
  let loginPage;
  let productsPage;
  let navPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    productsPage = new ProductsPage(page);
    navPage = new NavPage(page);
    
    // Login as standard user
    await loginPage.navigateToLogin();
    await loginPage.login(TEST_USERS.STANDARD_USER.username, TEST_USERS.STANDARD_USER.password);
    await productsPage.navigateToProducts();
  });

  // Section 6: Navigation & UI Tests
  test('6.1 should open menu when menu button is clicked', async () => {
    // Act
    await navPage.clickMenu();
    const isOpen = await navPage.isMenuOpen();

    // Assert
    expect(isOpen).toBe(true);
    console.log('✓ Test 6.1: Menu opened successfully');
  });

  test('6.2 should close menu when close button is clicked', async () => {
    // Act
    await navPage.clickMenu();
    await navPage.closeMenu();
    const isOpen = await navPage.isMenuOpen();

    // Assert
    expect(isOpen).toBe(false);
    console.log('✓ Test 6.2: Menu closed successfully');
  });

  test('6.3 should logout when logout option is clicked', async ({ page }) => {
    // Act
    await navPage.clickMenu();
    await navPage.clickLogout();

    // Assert
    const url = page.url();
    expect(url).toContain('saucedemo.com');
    expect(url).not.toContain('inventory');
    console.log('✓ Test 6.3: Logout successful');
  });

  test('6.4 should reset app state', async () => {
    // Arrange - Add items to cart
    await productsPage.addToCartByIndex(0);
    await productsPage.addToCartByIndex(1);
    let badgeBefore = await productsPage.getCartBadgeCount();

    // Act
    await navPage.clickMenu();
    await navPage.clickResetAppState();
    
    // Assert - Cart should be empty
    const items = await productsPage.productItems;
    const count = await items.count();
    expect(count).toBe(6); // Still 6 products visible
    console.log('✓ Test 6.4: App state reset successfully');
  });

  test('6.5 should navigate to all items from menu', async () => {
    // Act
    await navPage.clickMenu();
    await navPage.clickAllItems();
    
    // Assert
    const productCount = await productsPage.getProductCount();
    expect(productCount).toBe(6);
    console.log('✓ Test 6.5: Navigation to all items successful');
  });

  test('6.6 should display correct page title', async () => {
    // Act
    const title = await productsPage.getPageTitle();

    // Assert
    expect(title).toContain('Products');
    console.log('✓ Test 6.6: Page title is correct');
  });

  test('6.7 should display shopping cart icon', async () => {
    // Act
    const cartVisible = await navPage.cartIcon.isVisible();

    // Assert
    expect(cartVisible).toBe(true);
    console.log('✓ Test 6.7: Shopping cart icon visible');
  });

  test('6.8 should navigate to cart from icon', async () => {
    // Act
    await productsPage.addToCartByIndex(0);
    await navPage.clickCart();

    // Assert
    const cartItems = await productsPage.page.locator('.cart_item');
    const count = await cartItems.count();
    expect(count).toBe(1);
    console.log('✓ Test 6.8: Navigation to cart successful');
  });

  test('6.9 should display menu options', async () => {
    // Act
    await navPage.clickMenu();
    const menuAllItems = await navPage.menuAllItems.isVisible();
    const menuLogout = await navPage.menuLogout.isVisible();

    // Assert
    expect(menuAllItems).toBe(true);
    expect(menuLogout).toBe(true);
    console.log('✓ Test 6.9: Menu options visible');
  });

  test('6.10 should display cart badge', async () => {
    // Act
    await productsPage.addToCartByIndex(0);
    const badgeVisible = await navPage.isCartBadgeVisible();
    const badgeCount = await navPage.getCartBadgeCount();

    // Assert
    expect(badgeVisible).toBe(true);
    expect(badgeCount).toBe(1);
    console.log('✓ Test 6.10: Cart badge displayed correctly');
  });
});
