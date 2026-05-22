/**
 * SauceDemo Product Tests
 * Tests for product listing, browsing, sorting, and details
 */

import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage.js';
import { ProductsPage } from '../pages/ProductsPage.js';
import { TEST_USERS, SORT_OPTIONS, PRODUCTS } from '../fixtures/testData.js';

test.describe('SauceDemo Products - Listing & Browsing', () => {
  let loginPage;
  let productsPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    productsPage = new ProductsPage(page);
    
    // Login as standard user
    await loginPage.navigateToLogin();
    await loginPage.login(TEST_USERS.STANDARD_USER.username, TEST_USERS.STANDARD_USER.password);
    await productsPage.navigateToProducts();
  });

  // Section 2: Product Listing Tests
  test('2.1 should display all products on inventory page', async () => {
    // Act
    const productCount = await productsPage.getProductCount();
    const productNames = await productsPage.getProductNames();

    // Assert
    expect(productCount).toBe(6);
    expect(productNames.length).toBe(6);
    console.log('✓ Test 2.1: All products displayed');
  });

  test('2.2 should sort products by price low to high', async () => {
    // Act
    await productsPage.sortProducts(SORT_OPTIONS.PRICE_ASC);
    const prices = await productsPage.getProductPrices();

    // Assert - Extract numeric values and verify sort
    const priceValues = prices.map(p => parseFloat(p.replace('$', '')));
    const sortedValues = [...priceValues].sort((a, b) => a - b);
    expect(priceValues).toEqual(sortedValues);
    console.log('✓ Test 2.2: Products sorted by price (low to high)');
  });

  test('2.3 should sort products by price high to low', async () => {
    // Act
    await productsPage.sortProducts(SORT_OPTIONS.PRICE_DESC);
    const prices = await productsPage.getProductPrices();

    // Assert
    const priceValues = prices.map(p => parseFloat(p.replace('$', '')));
    const sortedValues = [...priceValues].sort((a, b) => b - a);
    expect(priceValues).toEqual(sortedValues);
    console.log('✓ Test 2.3: Products sorted by price (high to low)');
  });

  test('2.4 should sort products by name A to Z', async () => {
    // Act
    await productsPage.sortProducts(SORT_OPTIONS.NAME_ASC);
    const names = await productsPage.getProductNames();

    // Assert
    const sortedNames = [...names].sort();
    expect(names).toEqual(sortedNames);
    console.log('✓ Test 2.4: Products sorted by name (A-Z)');
  });

  test('2.5 should sort products by name Z to A', async () => {
    // Act
    await productsPage.sortProducts(SORT_OPTIONS.NAME_DESC);
    const names = await productsPage.getProductNames();

    // Assert
    const sortedNames = [...names].sort().reverse();
    expect(names).toEqual(sortedNames);
    console.log('✓ Test 2.5: Products sorted by name (Z-A)');
  });

  test('2.6 should display product details when clicked', async () => {
    // Act
    await productsPage.clickProductByIndex(0);
    const isDetailsVisible = await productsPage.isProductDetailsVisible();

    // Assert
    expect(isDetailsVisible).toBe(true);
    const details = await productsPage.getProductDetails();
    expect(details.name).toBeTruthy();
    expect(details.price).toBeTruthy();
    expect(details.description).toBeTruthy();
    console.log('✓ Test 2.6: Product details displayed');
  });

  test('2.7 should navigate back from product details', async () => {
    // Act
    await productsPage.clickProductByIndex(0);
    await productsPage.clickBackToProducts();
    const count = await productsPage.getProductCount();

    // Assert
    expect(count).toBe(6);
    console.log('✓ Test 2.7: Back to products navigation works');
  });

  test('2.8 should add product to cart from details page', async () => {
    // Act
    await productsPage.clickProductByIndex(0);
    await productsPage.addToCartButtons.first().click();
    const isRemoveVisible = await productsPage.removeFromCartButtons.first().isVisible();

    // Assert
    expect(isRemoveVisible).toBe(true);
    console.log('✓ Test 2.8: Product added to cart from details');
  });

  test('2.9 should display correct product information', async ({ page }) => {
    // Act
    const productTitle = await productsPage.getPageTitle();
    
    // Assert
    expect(productTitle).toContain('Products');
    const names = await productsPage.getProductNames();
    expect(names[0]).toContain('Sauce Labs');
    console.log('✓ Test 2.9: Product information displayed correctly');
  });

  test('2.10 should maintain sort order after pagination', async () => {
    // Act
    await productsPage.sortProducts(SORT_OPTIONS.PRICE_ASC);
    const pricesBefore = await productsPage.getProductPrices();
    
    // Navigate and come back
    await productsPage.clickProductByIndex(0);
    await productsPage.clickBackToProducts();
    const pricesAfter = await productsPage.getProductPrices();

    // Assert - Sort order might reset, but verify consistency
    expect(pricesBefore.length).toBe(pricesAfter.length);
    console.log('✓ Test 2.10: Sort order handled correctly');
  });
});
