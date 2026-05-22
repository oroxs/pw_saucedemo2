/**
 * SauceDemo Checkout Tests
 * Tests for checkout process and order completion
 */

import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage.js';
import { ProductsPage } from '../pages/ProductsPage.js';
import { CartPage } from '../pages/CartPage.js';
import { CheckoutPage } from '../pages/CheckoutPage.js';
import { TEST_USERS, CHECKOUT_DATA, ERROR_MESSAGES } from '../fixtures/testData.js';

test.describe('SauceDemo Checkout Process', () => {
  let loginPage;
  let productsPage;
  let cartPage;
  let checkoutPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    productsPage = new ProductsPage(page);
    cartPage = new CartPage(page);
    checkoutPage = new CheckoutPage(page);
    
    // Login and add items to cart
    await loginPage.navigateToLogin();
    await loginPage.login(TEST_USERS.STANDARD_USER.username, TEST_USERS.STANDARD_USER.password);
    await productsPage.navigateToProducts();
    await productsPage.addToCartByIndex(0);
    await productsPage.addToCartByIndex(1);
    await productsPage.clickCart();
    await cartPage.clickCheckout();
  });

  // Section 5: Checkout Tests
  test('5.1 should fill checkout form with valid information', async () => {
    // Act
    const { firstName, lastName, postalCode } = CHECKOUT_DATA.VALID_USER_1;
    await checkoutPage.fillCheckoutForm(firstName, lastName, postalCode);
    await checkoutPage.clickContinue();

    // Assert - Should proceed to order overview
    const itemCount = await checkoutPage.getOrderItemsCount();
    expect(itemCount).toBe(2);
    console.log('✓ Test 5.1: Checkout form filled successfully');
  });

  test('5.2 should show error with missing first name', async () => {
    // Act
    const { firstName, lastName, postalCode } = CHECKOUT_DATA.EMPTY_FIRST_NAME;
    await checkoutPage.fillCheckoutForm(firstName, lastName, postalCode);
    await checkoutPage.clickContinue();

    // Assert
    const isError = await checkoutPage.isErrorMessageDisplayed();
    expect(isError).toBe(true);
    const errorMsg = await checkoutPage.getErrorMessage();
    expect(errorMsg).toContain(ERROR_MESSAGES.MISSING_FIRST_NAME);
    console.log('✓ Test 5.2: Missing first name error displayed');
  });

  test('5.3 should show error with missing last name', async () => {
    // Act
    const { firstName, lastName, postalCode } = CHECKOUT_DATA.EMPTY_LAST_NAME;
    await checkoutPage.fillCheckoutForm(firstName, lastName, postalCode);
    await checkoutPage.clickContinue();

    // Assert
    const isError = await checkoutPage.isErrorMessageDisplayed();
    expect(isError).toBe(true);
    console.log('✓ Test 5.3: Missing last name error displayed');
  });

  test('5.4 should show error with missing postal code', async () => {
    // Act
    const { firstName, lastName, postalCode } = CHECKOUT_DATA.EMPTY_POSTAL_CODE;
    await checkoutPage.fillCheckoutForm(firstName, lastName, postalCode);
    await checkoutPage.clickContinue();

    // Assert
    const isError = await checkoutPage.isErrorMessageDisplayed();
    expect(isError).toBe(true);
    console.log('✓ Test 5.4: Missing postal code error displayed');
  });

  test('5.5 should display order overview with items', async () => {
    // Act
    const { firstName, lastName, postalCode } = CHECKOUT_DATA.VALID_USER_1;
    await checkoutPage.fillCheckoutForm(firstName, lastName, postalCode);
    await checkoutPage.clickContinue();

    // Assert
    const items = await checkoutPage.getAllOrderItems();
    expect(items.length).toBe(2);
    console.log('✓ Test 5.5: Order overview displayed with correct items');
  });

  test('5.6 should display correct subtotal', async () => {
    // Act
    const { firstName, lastName, postalCode } = CHECKOUT_DATA.VALID_USER_1;
    await checkoutPage.fillCheckoutForm(firstName, lastName, postalCode);
    await checkoutPage.clickContinue();
    const subtotal = await checkoutPage.getSubtotal();

    // Assert
    expect(subtotal).toBeGreaterThan(0);
    console.log(`✓ Test 5.6: Subtotal displayed: $${subtotal}`);
  });

  test('5.7 should calculate tax correctly', async () => {
    // Act
    const { firstName, lastName, postalCode } = CHECKOUT_DATA.VALID_USER_1;
    await checkoutPage.fillCheckoutForm(firstName, lastName, postalCode);
    await checkoutPage.clickContinue();
    const subtotal = await checkoutPage.getSubtotal();
    const tax = await checkoutPage.getTax();

    // Assert - Tax should be approximately 8% of subtotal
    const expectedTax = subtotal * 0.08;
    const tolerance = 0.01;
    expect(Math.abs(tax - expectedTax)).toBeLessThan(tolerance);
    console.log(`✓ Test 5.7: Tax calculated correctly: $${tax}`);
  });

  test('5.8 should calculate total correctly', async () => {
    // Act
    const { firstName, lastName, postalCode } = CHECKOUT_DATA.VALID_USER_1;
    await checkoutPage.fillCheckoutForm(firstName, lastName, postalCode);
    await checkoutPage.clickContinue();
    const subtotal = await checkoutPage.getSubtotal();
    const tax = await checkoutPage.getTax();
    const total = await checkoutPage.getTotal();

    // Assert
    const expectedTotal = subtotal + tax;
    const tolerance = 0.01;
    expect(Math.abs(total - expectedTotal)).toBeLessThan(tolerance);
    console.log(`✓ Test 5.8: Total calculated correctly: $${total}`);
  });

  test('5.9 should complete order successfully', async () => {
    // Act
    const { firstName, lastName, postalCode } = CHECKOUT_DATA.VALID_USER_1;
    await checkoutPage.fillCheckoutForm(firstName, lastName, postalCode);
    await checkoutPage.clickContinue();
    await checkoutPage.clickFinish();

    // Assert
    const isSuccessful = await checkoutPage.isOrderSuccessful();
    expect(isSuccessful).toBe(true);
    const successMsg = await checkoutPage.getSuccessMessage();
    expect(successMsg).toContain('Thank you');
    console.log('✓ Test 5.9: Order completed successfully');
  });

  test('5.10 should accept special characters in names', async () => {
    // Act
    const { firstName, lastName, postalCode } = CHECKOUT_DATA.SPECIAL_CHAR_USER;
    await checkoutPage.fillCheckoutForm(firstName, lastName, postalCode);
    await checkoutPage.clickContinue();

    // Assert - Should proceed without error
    const itemCount = await checkoutPage.getOrderItemsCount();
    expect(itemCount).toBe(2);
    console.log('✓ Test 5.10: Special characters accepted in names');
  });

  test('5.11 should accept numeric characters in names', async () => {
    // Act
    const { firstName, lastName, postalCode } = CHECKOUT_DATA.NUMERIC_USER;
    await checkoutPage.fillCheckoutForm(firstName, lastName, postalCode);
    await checkoutPage.clickContinue();

    // Assert
    const itemCount = await checkoutPage.getOrderItemsCount();
    expect(itemCount).toBe(2);
    console.log('✓ Test 5.11: Numeric characters accepted in names');
  });

  test('5.12 should cancel checkout and return to products', async ({ page }) => {
    // Act
    await checkoutPage.clickCancel();

    // Assert - Should return to inventory page
    const url = page.url();
    expect(url).toContain('inventory');
    console.log('✓ Test 5.12: Checkout cancelled successfully');
  });
});
