/**
 * SauceDemo Edge Cases and Validation Tests
 * Tests for edge cases, special characters, and unusual input scenarios
 */

import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage.js';
import { ProductsPage } from '../pages/ProductsPage.js';
import { CartPage } from '../pages/CartPage.js';
import { CheckoutPage } from '../pages/CheckoutPage.js';
import { TEST_USERS, CHECKOUT_DATA, NEGATIVE_TEST_CASES } from '../fixtures/testData.js';

test.describe('SauceDemo Edge Cases & Validation', () => {
  let loginPage;
  let productsPage;
  let cartPage;
  let checkoutPage;

  // Section 9: Edge Cases & Validation
  test('9.1 should handle empty string in all checkout fields', async ({ page }) => {
    // Arrange
    loginPage = new LoginPage(page);
    productsPage = new ProductsPage(page);
    cartPage = new CartPage(page);
    checkoutPage = new CheckoutPage(page);

    await loginPage.navigateToLogin();
    await loginPage.login(TEST_USERS.STANDARD_USER.username, TEST_USERS.STANDARD_USER.password);
    await productsPage.navigateToProducts();
    await productsPage.addToCartByIndex(0);
    await productsPage.clickCart();
    await cartPage.clickCheckout();

    // Act
    await checkoutPage.fillCheckoutForm('', '', '');
    await checkoutPage.clickContinue();

    // Assert
    const isError = await checkoutPage.isErrorMessageDisplayed();
    expect(isError).toBe(true);
    console.log('✓ Test 9.1: Empty fields validation works');
  });

  test('9.2 should accept special characters in first name', async ({ page }) => {
    // Arrange
    loginPage = new LoginPage(page);
    productsPage = new ProductsPage(page);
    cartPage = new CartPage(page);
    checkoutPage = new CheckoutPage(page);

    await loginPage.navigateToLogin();
    await loginPage.login(TEST_USERS.STANDARD_USER.username, TEST_USERS.STANDARD_USER.password);
    await productsPage.navigateToProducts();
    await productsPage.addToCartByIndex(0);
    await productsPage.clickCart();
    await cartPage.clickCheckout();

    // Act
    const { firstName, lastName, postalCode } = CHECKOUT_DATA.SPECIAL_CHAR_USER;
    await checkoutPage.fillCheckoutForm(firstName, lastName, postalCode);
    await checkoutPage.clickContinue();

    // Assert
    const itemCount = await checkoutPage.getOrderItemsCount();
    expect(itemCount).toBe(1);
    console.log('✓ Test 9.2: Special characters in first name accepted');
  });

  test('9.3 should accept numbers in name fields', async ({ page }) => {
    // Arrange
    loginPage = new LoginPage(page);
    productsPage = new ProductsPage(page);
    cartPage = new CartPage(page);
    checkoutPage = new CheckoutPage(page);

    await loginPage.navigateToLogin();
    await loginPage.login(TEST_USERS.STANDARD_USER.username, TEST_USERS.STANDARD_USER.password);
    await productsPage.navigateToProducts();
    await productsPage.addToCartByIndex(0);
    await productsPage.clickCart();
    await cartPage.clickCheckout();

    // Act
    const { firstName, lastName, postalCode } = CHECKOUT_DATA.NUMERIC_USER;
    await checkoutPage.fillCheckoutForm(firstName, lastName, postalCode);
    await checkoutPage.clickContinue();

    // Assert
    const itemCount = await checkoutPage.getOrderItemsCount();
    expect(itemCount).toBe(1);
    console.log('✓ Test 9.3: Numbers in names accepted');
  });

  test('9.4 should handle very long input in postal code', async ({ page }) => {
    // Arrange
    loginPage = new LoginPage(page);
    productsPage = new ProductsPage(page);
    cartPage = new CartPage(page);
    checkoutPage = new CheckoutPage(page);

    await loginPage.navigateToLogin();
    await loginPage.login(TEST_USERS.STANDARD_USER.username, TEST_USERS.STANDARD_USER.password);
    await productsPage.navigateToProducts();
    await productsPage.addToCartByIndex(0);
    await productsPage.clickCart();
    await cartPage.clickCheckout();

    // Act
    const longPostalCode = '1'.repeat(100);
    await checkoutPage.fillCheckoutForm('John', 'Doe', longPostalCode);
    await checkoutPage.clickContinue();

    // Assert
    const itemCount = await checkoutPage.getOrderItemsCount();
    expect(itemCount).toBe(1);
    console.log('✓ Test 9.4: Long postal code accepted');
  });

  test('9.5 should handle whitespace in checkout fields', async ({ page }) => {
    // Arrange
    loginPage = new LoginPage(page);
    productsPage = new ProductsPage(page);
    cartPage = new CartPage(page);
    checkoutPage = new CheckoutPage(page);

    await loginPage.navigateToLogin();
    await loginPage.login(TEST_USERS.STANDARD_USER.username, TEST_USERS.STANDARD_USER.password);
    await productsPage.navigateToProducts();
    await productsPage.addToCartByIndex(0);
    await productsPage.clickCart();
    await cartPage.clickCheckout();

    // Act
    await checkoutPage.fillCheckoutForm('   John   ', '   Doe   ', '   12345   ');
    await checkoutPage.clickContinue();

    // Assert
    const itemCount = await checkoutPage.getOrderItemsCount();
    expect(itemCount).toBe(1);
    console.log('✓ Test 9.5: Whitespace handled in checkout fields');
  });

  test('9.6 should handle null/undefined cart gracefully', async ({ page }) => {
    // Arrange
    loginPage = new LoginPage(page);
    productsPage = new ProductsPage(page);

    await loginPage.navigateToLogin();
    await loginPage.login(TEST_USERS.STANDARD_USER.username, TEST_USERS.STANDARD_USER.password);
    await productsPage.navigateToProducts();

    // Act - Navigate to empty cart
    await productsPage.clickCart();

    // Assert
    const cartPage = new CartPage(page);
    const isEmpty = await cartPage.isCartEmpty();
    expect(isEmpty).toBe(true);
    console.log('✓ Test 9.6: Empty cart handled gracefully');
  });

  test('9.7 should handle rapid add/remove operations', async ({ page }) => {
    // Arrange
    loginPage = new LoginPage(page);
    productsPage = new ProductsPage(page);

    await loginPage.navigateToLogin();
    await loginPage.login(TEST_USERS.STANDARD_USER.username, TEST_USERS.STANDARD_USER.password);
    await productsPage.navigateToProducts();

    // Act - Rapid add/remove
    await productsPage.addToCartByIndex(0);
    let badge = await productsPage.getCartBadgeCount();
    expect(badge).toBe(1);

    // Remove and add again
    await productsPage.removeFromCartByIndex(0);
    badge = await productsPage.getCartBadgeCount();
    expect(badge).toBe(0);

    // Assert
    console.log('✓ Test 9.7: Rapid add/remove operations handled');
  });

  test('9.8 should validate case sensitivity in product names', async ({ page }) => {
    // Arrange
    loginPage = new LoginPage(page);
    productsPage = new ProductsPage(page);

    await loginPage.navigateToLogin();
    await loginPage.login(TEST_USERS.STANDARD_USER.username, TEST_USERS.STANDARD_USER.password);
    await productsPage.navigateToProducts();

    // Act
    const productNames = await productsPage.getProductNames();

    // Assert
    expect(productNames[0]).toMatch(/Sauce Labs/);
    console.log('✓ Test 9.8: Product name case handled correctly');
  });

  test('9.9 should handle currency formatting correctly', async ({ page }) => {
    // Arrange
    loginPage = new LoginPage(page);
    productsPage = new ProductsPage(page);

    await loginPage.navigateToLogin();
    await loginPage.login(TEST_USERS.STANDARD_USER.username, TEST_USERS.STANDARD_USER.password);
    await productsPage.navigateToProducts();

    // Act
    const prices = await productsPage.getProductPrices();

    // Assert
    prices.forEach(price => {
      expect(price).toMatch(/^\$/); // Should start with $
      expect(parseFloat(price.replace('$', ''))).toBeGreaterThan(0);
    });
    console.log('✓ Test 9.9: Currency formatting correct');
  });

  test('9.10 should handle unicode characters in checkout', async ({ page }) => {
    // Arrange
    loginPage = new LoginPage(page);
    productsPage = new ProductsPage(page);
    cartPage = new CartPage(page);
    checkoutPage = new CheckoutPage(page);

    await loginPage.navigateToLogin();
    await loginPage.login(TEST_USERS.STANDARD_USER.username, TEST_USERS.STANDARD_USER.password);
    await productsPage.navigateToProducts();
    await productsPage.addToCartByIndex(0);
    await productsPage.clickCart();
    await cartPage.clickCheckout();

    // Act
    await checkoutPage.fillCheckoutForm('François', 'Müller', '12345');
    await checkoutPage.clickContinue();

    // Assert
    const itemCount = await checkoutPage.getOrderItemsCount();
    expect(itemCount).toBe(1);
    console.log('✓ Test 9.10: Unicode characters in checkout accepted');
  });

  // Section 10: Price Calculations
  test('10.1 should calculate subtotal correctly for multiple items', async ({ page }) => {
    // Arrange
    loginPage = new LoginPage(page);
    productsPage = new ProductsPage(page);
    cartPage = new CartPage(page);
    checkoutPage = new CheckoutPage(page);

    await loginPage.navigateToLogin();
    await loginPage.login(TEST_USERS.STANDARD_USER.username, TEST_USERS.STANDARD_USER.password);
    await productsPage.navigateToProducts();
    await productsPage.addToCartByIndex(0); // $29.99
    await productsPage.addToCartByIndex(1); // $9.99
    await productsPage.clickCart();
    await cartPage.clickCheckout();

    const { firstName, lastName, postalCode } = CHECKOUT_DATA.VALID_USER_1;
    await checkoutPage.fillCheckoutForm(firstName, lastName, postalCode);
    await checkoutPage.clickContinue();

    // Act
    const subtotal = await checkoutPage.getSubtotal();

    // Assert
    expect(subtotal).toBeLessThan(50);
    expect(subtotal).toBeGreaterThan(30);
    console.log(`✓ Test 10.1: Subtotal calculated: $${subtotal}`);
  });

  test('10.2 should apply correct tax percentage', async ({ page }) => {
    // Arrange
    loginPage = new LoginPage(page);
    productsPage = new ProductsPage(page);
    cartPage = new CartPage(page);
    checkoutPage = new CheckoutPage(page);

    await loginPage.navigateToLogin();
    await loginPage.login(TEST_USERS.STANDARD_USER.username, TEST_USERS.STANDARD_USER.password);
    await productsPage.navigateToProducts();
    await productsPage.addToCartByIndex(0);
    await productsPage.clickCart();
    await cartPage.clickCheckout();

    const { firstName, lastName, postalCode } = CHECKOUT_DATA.VALID_USER_1;
    await checkoutPage.fillCheckoutForm(firstName, lastName, postalCode);
    await checkoutPage.clickContinue();

    // Act
    const subtotal = await checkoutPage.getSubtotal();
    const tax = await checkoutPage.getTax();

    // Assert - Tax should be 8% of subtotal
    const expectedTax = subtotal * 0.08;
    expect(Math.abs(tax - expectedTax)).toBeLessThan(0.5);
    console.log(`✓ Test 10.2: Tax percentage correct: ${((tax / subtotal) * 100).toFixed(2)}%`);
  });

  test('10.3 should calculate total as subtotal plus tax', async ({ page }) => {
    // Arrange
    loginPage = new LoginPage(page);
    productsPage = new ProductsPage(page);
    cartPage = new CartPage(page);
    checkoutPage = new CheckoutPage(page);

    await loginPage.navigateToLogin();
    await loginPage.login(TEST_USERS.STANDARD_USER.username, TEST_USERS.STANDARD_USER.password);
    await productsPage.navigateToProducts();
    await productsPage.addToCartByIndex(0);
    await productsPage.addToCartByIndex(1);
    await productsPage.addToCartByIndex(2);
    await productsPage.clickCart();
    await cartPage.clickCheckout();

    const { firstName, lastName, postalCode } = CHECKOUT_DATA.VALID_USER_1;
    await checkoutPage.fillCheckoutForm(firstName, lastName, postalCode);
    await checkoutPage.clickContinue();

    // Act
    const subtotal = await checkoutPage.getSubtotal();
    const tax = await checkoutPage.getTax();
    const total = await checkoutPage.getTotal();

    // Assert
    const expectedTotal = subtotal + tax;
    expect(Math.abs(total - expectedTotal)).toBeLessThan(0.1);
    console.log(`✓ Test 10.3: Total calculation correct: $${total}`);
  });
});
