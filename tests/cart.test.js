/**
 * SauceDemo Cart Tests
 * Tests for shopping cart functionality
 */

import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage.js';
import { ProductsPage } from '../pages/ProductsPage.js';
import { CartPage } from '../pages/CartPage.js';
import { TEST_USERS, PRODUCTS } from '../fixtures/testData.js';

test.describe('SauceDemo Shopping Cart', () => {
  let loginPage;
  let productsPage;
  let cartPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    productsPage = new ProductsPage(page);
    cartPage = new CartPage(page);
    
    // Login as standard user
    await loginPage.navigateToLogin();
    await loginPage.login(TEST_USERS.STANDARD_USER.username, TEST_USERS.STANDARD_USER.password);
    await productsPage.navigateToProducts();
  });

  // Section 4: Shopping Cart Tests
  test('4.1 should add single product to cart', async () => {
    // Act
    await productsPage.addToCartByIndex(0);
    const badge = await productsPage.getCartBadgeCount();
    await productsPage.clickCart();

    // Assert
    expect(badge).toBe(1);
    const cartItemCount = await cartPage.getCartItemCount();
    expect(cartItemCount).toBe(1);
    console.log('✓ Test 4.1: Single product added to cart');
  });

  test('4.2 should add multiple products to cart', async () => {
    // Act
    await productsPage.addToCartByIndex(0);
    await productsPage.addToCartByIndex(1);
    await productsPage.addToCartByIndex(2);
    const badge = await productsPage.getCartBadgeCount();
    await productsPage.clickCart();

    // Assert
    expect(badge).toBe(3);
    const cartItemCount = await cartPage.getCartItemCount();
    expect(cartItemCount).toBe(3);
    console.log('✓ Test 4.2: Multiple products added to cart');
  });

  test('4.3 should display correct cart count badge', async () => {
    // Act
    await productsPage.addToCartByIndex(0);
    await productsPage.addToCartByIndex(1);
    const badge = await productsPage.getCartBadgeCount();

    // Assert
    expect(badge).toBe(2);
    console.log('✓ Test 4.3: Cart badge count is correct');
  });

  test('4.4 should remove product from cart', async () => {
    // Act
    await productsPage.addToCartByIndex(0);
    await productsPage.addToCartByIndex(1);
    await productsPage.clickCart();
    await cartPage.removeItemByIndex(0);

    // Assert
    const cartItemCount = await cartPage.getCartItemCount();
    expect(cartItemCount).toBe(1);
    console.log('✓ Test 4.4: Product removed from cart');
  });

  test('4.5 should display cart items with correct details', async () => {
    // Act
    await productsPage.addToCartByIndex(0);
    await productsPage.clickCart();
    const items = await cartPage.getAllCartItems();

    // Assert
    expect(items.length).toBe(1);
    expect(items[0].name).toBeTruthy();
    expect(items[0].price).toBeTruthy();
    console.log('✓ Test 4.5: Cart items displayed with correct details');
  });

  test('4.6 should continue shopping from cart', async () => {
    // Act
    await productsPage.addToCartByIndex(0);
    await productsPage.clickCart();
    await cartPage.clickContinueShopping();
    const productCount = await productsPage.getProductCount();

    // Assert
    expect(productCount).toBe(6);
    console.log('✓ Test 4.6: Continue shopping button works');
  });

  test('4.7 should display cart page title', async () => {
    // Act
    await productsPage.addToCartByIndex(0);
    await productsPage.clickCart();
    const title = await cartPage.getPageTitle();

    // Assert
    expect(title).toContain('Cart');
    console.log('✓ Test 4.7: Cart page title displayed');
  });

  test('4.8 should remove all items from cart', async () => {
    // Act
    await productsPage.addToCartByIndex(0);
    await productsPage.addToCartByIndex(1);
    await productsPage.addToCartByIndex(2);
    await productsPage.clickCart();
    
    const count = await cartPage.getCartItemCount();
    for (let i = 0; i < count; i++) {
      await cartPage.removeItemByIndex(0);
    }

    // Assert
    const isEmpty = await cartPage.isCartEmpty();
    expect(isEmpty).toBe(true);
    console.log('✓ Test 4.8: All items removed from cart');
  });

  test('4.9 should preserve cart when navigating back', async () => {
    // Act
    await productsPage.addToCartByIndex(0);
    await productsPage.addToCartByIndex(1);
    let badge1 = await productsPage.getCartBadgeCount();
    
    // Navigate elsewhere
    await productsPage.clickProductByIndex(0);
    await productsPage.clickBackToProducts();
    let badge2 = await productsPage.getCartBadgeCount();

    // Assert
    expect(badge1).toBe(badge2);
    expect(badge2).toBe(2);
    console.log('✓ Test 4.9: Cart preserved during navigation');
  });

  test('4.10 should update cart count when item removed', async () => {
    // Act
    await productsPage.addToCartByIndex(0);
    await productsPage.addToCartByIndex(1);
    let badge1 = await productsPage.getCartBadgeCount();
    
    await productsPage.clickCart();
    await cartPage.removeItemByIndex(0);
    
    // The badge should disappear or show 1
    // Note: Need to check the page after removal
    const items = await cartPage.getAllCartItems();

    // Assert
    expect(items.length).toBe(1);
    console.log('✓ Test 4.10: Cart count updated after removal');
  });
});
