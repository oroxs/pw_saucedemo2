/**
 * SauceDemo Special Users Tests
 * Tests for problem user, performance glitch user, and other special accounts
 */

import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage.js';
import { ProductsPage } from '../pages/ProductsPage.js';
import { CartPage } from '../pages/CartPage.js';
import { CheckoutPage } from '../pages/CheckoutPage.js';
import { TEST_USERS, CHECKOUT_DATA } from '../fixtures/testData.js';

test.describe('SauceDemo Special Users', () => {
  let loginPage;
  let productsPage;
  let cartPage;
  let checkoutPage;

  // Section 8: Special User Behaviors
  test('8.1 should allow problem user to login and use app', async ({ page }) => {
    // Arrange
    loginPage = new LoginPage(page);
    productsPage = new ProductsPage(page);

    // Act
    await loginPage.navigateToLogin();
    await loginPage.login(TEST_USERS.PROBLEM_USER.username, TEST_USERS.PROBLEM_USER.password);
    await productsPage.navigateToProducts();

    // Assert - App should work despite UI issues
    const productCount = await productsPage.getProductCount();
    expect(productCount).toBe(6);
    console.log('✓ Test 8.1: Problem user can login and use app');
  });

  test('8.2 should allow problem user to complete purchase', async ({ page }) => {
    // Arrange
    loginPage = new LoginPage(page);
    productsPage = new ProductsPage(page);
    cartPage = new CartPage(page);
    checkoutPage = new CheckoutPage(page);

    // Act
    await loginPage.navigateToLogin();
    await loginPage.login(TEST_USERS.PROBLEM_USER.username, TEST_USERS.PROBLEM_USER.password);
    await productsPage.navigateToProducts();
    await productsPage.addToCartByIndex(0);
    await productsPage.clickCart();
    await cartPage.clickCheckout();

    const { firstName, lastName, postalCode } = CHECKOUT_DATA.VALID_USER_1;
    await checkoutPage.fillCheckoutForm(firstName, lastName, postalCode);
    await checkoutPage.clickContinue();
    await checkoutPage.clickFinish();

    // Assert
    const isSuccessful = await checkoutPage.isOrderSuccessful();
    expect(isSuccessful).toBe(true);
    console.log('✓ Test 8.2: Problem user can complete purchase');
  });

  test('8.3 should allow performance glitch user to login', async ({ page }) => {
    // Arrange
    loginPage = new LoginPage(page);
    productsPage = new ProductsPage(page);

    // Act - Increased timeout for slow performance
    page.setDefaultTimeout(10000);
    await loginPage.navigateToLogin();
    await loginPage.login(TEST_USERS.PERFORMANCE_USER.username, TEST_USERS.PERFORMANCE_USER.password);
    await productsPage.navigateToProducts();

    // Assert
    const productCount = await productsPage.getProductCount();
    expect(productCount).toBe(6);
    console.log('✓ Test 8.3: Performance glitch user can login');
  });

  test('8.4 should allow performance glitch user to add to cart', async ({ page }) => {
    // Arrange
    loginPage = new LoginPage(page);
    productsPage = new ProductsPage(page);

    // Act - Handle slow performance
    page.setDefaultTimeout(10000);
    await loginPage.navigateToLogin();
    await loginPage.login(TEST_USERS.PERFORMANCE_USER.username, TEST_USERS.PERFORMANCE_USER.password);
    await productsPage.navigateToProducts();
    await productsPage.addToCartByIndex(0);

    // Assert
    const badge = await productsPage.getCartBadgeCount();
    expect(badge).toBe(1);
    console.log('✓ Test 8.4: Performance glitch user can add to cart');
  });

  test('8.5 should allow performance glitch user to checkout', async ({ page }) => {
    // Arrange
    loginPage = new LoginPage(page);
    productsPage = new ProductsPage(page);
    cartPage = new CartPage(page);
    checkoutPage = new CheckoutPage(page);

    // Act - Handle slow performance with extended timeouts
    page.setDefaultTimeout(15000);
    await loginPage.navigateToLogin();
    await loginPage.login(TEST_USERS.PERFORMANCE_USER.username, TEST_USERS.PERFORMANCE_USER.password);
    await productsPage.navigateToProducts();
    await productsPage.addToCartByIndex(0);
    await productsPage.addToCartByIndex(1);
    await productsPage.clickCart();
    await cartPage.clickCheckout();

    const { firstName, lastName, postalCode } = CHECKOUT_DATA.VALID_USER_1;
    await checkoutPage.fillCheckoutForm(firstName, lastName, postalCode);
    await checkoutPage.clickContinue();
    await checkoutPage.clickFinish();

    // Assert
    const isSuccessful = await checkoutPage.isOrderSuccessful();
    expect(isSuccessful).toBe(true);
    console.log('✓ Test 8.5: Performance glitch user can complete checkout');
  });

  test('8.6 should verify locked user cannot login', async ({ page }) => {
    // Arrange
    loginPage = new LoginPage(page);

    // Act
    await loginPage.navigateToLogin();
    await loginPage.login(TEST_USERS.LOCKED_OUT_USER.username, TEST_USERS.LOCKED_OUT_USER.password);

    // Assert
    const isError = await loginPage.isErrorMessageDisplayed();
    expect(isError).toBe(true);
    const errorText = await loginPage.getErrorMessageText();
    expect(errorText).toContain('locked out');
    console.log('✓ Test 8.6: Locked user cannot login');
  });

  test('8.7 should maintain app functionality despite UI issues (problem user)', async ({ page }) => {
    // Arrange
    loginPage = new LoginPage(page);
    productsPage = new ProductsPage(page);

    // Act
    await loginPage.navigateToLogin();
    await loginPage.login(TEST_USERS.PROBLEM_USER.username, TEST_USERS.PROBLEM_USER.password);
    await productsPage.navigateToProducts();
    
    // Try sorting
    await productsPage.sortProducts('az');
    const names = await productsPage.getProductNames();

    // Assert
    expect(names.length).toBe(6);
    console.log('✓ Test 8.7: App functionality maintained for problem user');
  });

  test('8.8 should handle slow page loads (performance glitch user)', async ({ page }) => {
    // Arrange
    loginPage = new LoginPage(page);
    productsPage = new ProductsPage(page);

    // Act
    page.setDefaultTimeout(15000);
    await loginPage.navigateToLogin();
    await loginPage.login(TEST_USERS.PERFORMANCE_USER.username, TEST_USERS.PERFORMANCE_USER.password);
    
    // Navigate through multiple pages
    await productsPage.navigateToProducts();
    await productsPage.clickProductByIndex(0);
    await productsPage.clickBackToProducts();

    // Assert - Should complete without timeout
    const productCount = await productsPage.getProductCount();
    expect(productCount).toBe(6);
    console.log('✓ Test 8.8: Slow page loads handled successfully');
  });
});
