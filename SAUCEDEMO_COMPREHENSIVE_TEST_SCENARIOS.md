# SauceDemo - Comprehensive Test Scenarios

## Overview
This document outlines comprehensive test scenarios for SauceDemo (https://www.saucedemo.com/) covering all major features and functionality using Playwright.

---

## Test Credentials Available
- **Standard User**: `standard_user` / `secret_sauce`
- **Problem User**: `problem_user` / `secret_sauce`
- **Performance Glitch User**: `performance_glitch_user` / `secret_sauce`
- **Locked User**: `locked_out_user` / `secret_sauce`
- **Invalid User**: `invalid_user` / `wrong_password`

---

# SECTION 1: LOGIN & AUTHENTICATION SCENARIOS

## Test Scenario 1.1: Successful Login - Standard User
**Objective**: Verify that a standard user can successfully login with valid credentials.
**Test Steps**:
1. Navigate to https://www.saucedemo.com/
2. Enter username: `standard_user`
3. Enter password: `secret_sauce`
4. Click Login button
**Expected Result**: ✓ Successfully redirected to inventory page with products displayed

---

## Test Scenario 1.2: Successful Login - Problem User
**Objective**: Verify that a problem user can login (displays UI issues).
**Test Steps**:
1. Navigate to https://www.saucedemo.com/
2. Enter username: `problem_user`
3. Enter password: `secret_sauce`
4. Click Login button
**Expected Result**: ✓ Logged in successfully (note: images won't load properly - this is expected behavior)

---

## Test Scenario 1.3: Successful Login - Performance Glitch User
**Objective**: Verify that performance glitch user can login (slow performance).
**Test Steps**:
1. Navigate to https://www.saucedemo.com/
2. Enter username: `performance_glitch_user`
3. Enter password: `secret_sauce`
4. Click Login button
**Expected Result**: ✓ Logged in successfully (page loads slowly)

---

## Test Scenario 1.4: Locked User Cannot Login
**Objective**: Verify that a locked user receives an error message.
**Test Steps**:
1. Navigate to https://www.saucedemo.com/
2. Enter username: `locked_out_user`
3. Enter password: `secret_sauce`
4. Click Login button
**Expected Result**: ✗ Error message displayed: "Epic sadface: Sorry, this user has been locked out."

---

## Test Scenario 1.5: Invalid Credentials
**Objective**: Verify that invalid credentials show an error message.
**Test Steps**:
1. Navigate to https://www.saucedemo.com/
2. Enter username: `invalid_user`
3. Enter password: `wrong_password`
4. Click Login button
**Expected Result**: ✗ Error message displayed: "Epic sadface: Username and password do not match any user in this service"

---

## Test Scenario 1.6: Empty Username
**Objective**: Verify that empty username shows validation error.
**Test Steps**:
1. Navigate to https://www.saucedemo.com/
2. Leave username field empty
3. Enter password: `secret_sauce`
4. Click Login button
**Expected Result**: ✗ Error message: "Epic sadface: Username is required"

---

## Test Scenario 1.7: Empty Password
**Objective**: Verify that empty password shows validation error.
**Test Steps**:
1. Navigate to https://www.saucedemo.com/
2. Enter username: `standard_user`
3. Leave password field empty
4. Click Login button
**Expected Result**: ✗ Error message: "Epic sadface: Password is required"

---

## Test Scenario 1.8: Both Fields Empty
**Objective**: Verify that both empty fields show validation error.
**Test Steps**:
1. Navigate to https://www.saucedemo.com/
2. Leave both username and password empty
3. Click Login button
**Expected Result**: ✗ Error message displayed

---

# SECTION 2: PRODUCT LISTING & BROWSING SCENARIOS

## Test Scenario 2.1: View All Products
**Objective**: Verify that all products are displayed on the inventory page.
**Test Steps**:
1. Login with valid credentials (standard_user)
2. Verify products are displayed in a grid layout
3. Verify product names, descriptions, prices, and images are visible
**Expected Result**: ✓ All 6 products displayed: Sauce Labs Backpack, Bike Light, Bolt T-Shirt, Fleece Jacket, Onesie, T-Shirt (Red)

---

## Test Scenario 2.2: Sort Products - Price (Low to High)
**Objective**: Verify that products can be sorted by price from low to high.
**Test Steps**:
1. Login and navigate to inventory page
2. Click on sorting dropdown
3. Select "Price (low to high)"
4. Verify products are reordered
**Expected Result**: ✓ Products sorted in ascending price order

---

## Test Scenario 2.3: Sort Products - Price (High to Low)
**Objective**: Verify that products can be sorted by price from high to low.
**Test Steps**:
1. Login and navigate to inventory page
2. Click on sorting dropdown
3. Select "Price (high to low)"
4. Verify products are reordered
**Expected Result**: ✓ Products sorted in descending price order

---

## Test Scenario 2.4: Sort Products - Name (A to Z)
**Objective**: Verify that products can be sorted by name alphabetically.
**Test Steps**:
1. Login and navigate to inventory page
2. Click on sorting dropdown
3. Select "Name (A to Z)"
4. Verify products are reordered
**Expected Result**: ✓ Products sorted alphabetically A-Z

---

## Test Scenario 2.5: Sort Products - Name (Z to A)
**Objective**: Verify that products can be sorted by name in reverse alphabetically.
**Test Steps**:
1. Login and navigate to inventory page
2. Click on sorting dropdown
3. Select "Name (Z to A)"
4. Verify products are reordered
**Expected Result**: ✓ Products sorted alphabetically Z-A

---

# SECTION 3: PRODUCT DETAILS & INTERACTION SCENARIOS

## Test Scenario 3.1: View Product Details
**Objective**: Verify that clicking on a product shows detailed information.
**Test Steps**:
1. Login and navigate to inventory page
2. Click on any product name or image
3. Verify product details page is displayed
**Expected Result**: ✓ Product detail page shows: product name, description, price, and quantity selector

---

## Test Scenario 3.2: Add Product to Cart from Details Page
**Objective**: Verify that products can be added to cart from the details page.
**Test Steps**:
1. Login and navigate to inventory page
2. Click on product details
3. Click "Add to cart" button
4. Verify button changes to "Remove from cart"
**Expected Result**: ✓ Product added to cart, button state changes

---

## Test Scenario 3.3: Back to Products from Details
**Objective**: Verify that user can navigate back from product details page.
**Test Steps**:
1. Login and navigate to inventory page
2. Click on product details
3. Click "Back to products" button
4. Verify inventory page is displayed again
**Expected Result**: ✓ Successfully returned to inventory page

---

# SECTION 4: SHOPPING CART SCENARIOS

## Test Scenario 4.1: Add Single Product to Cart
**Objective**: Verify that a product can be added to the cart from inventory.
**Test Steps**:
1. Login and navigate to inventory page
2. Click "Add to cart" button on any product
3. Verify cart count increases to 1
4. Click shopping cart icon
**Expected Result**: ✓ Product appears in cart with correct price and details

---

## Test Scenario 4.2: Add Multiple Products to Cart
**Objective**: Verify that multiple different products can be added to cart.
**Test Steps**:
1. Login and navigate to inventory page
2. Add product 1 to cart
3. Add product 2 to cart
4. Add product 3 to cart
5. Click cart icon
**Expected Result**: ✓ All 3 products appear in cart

---

## Test Scenario 4.3: Add Same Product Multiple Times
**Objective**: Verify that the same product quantity increases when added multiple times.
**Test Steps**:
1. Login and navigate to inventory page
2. Click "Add to cart" button on product 1
3. Click "Add to cart" button again (or from detail page)
4. Click cart icon
**Expected Result**: ✓ Product quantity shows as increased in cart

---

## Test Scenario 4.4: Remove Product from Cart
**Objective**: Verify that products can be removed from the shopping cart.
**Test Steps**:
1. Login and add product to cart
2. Click shopping cart icon
3. Click "Remove" button on product
4. Verify product is removed from cart
**Expected Result**: ✓ Product removed, cart count decreases

---

## Test Scenario 4.5: Cart Badge Count
**Objective**: Verify that cart badge shows correct product count.
**Test Steps**:
1. Login
2. Add 3 products to cart
3. Check shopping cart badge
**Expected Result**: ✓ Badge displays "3"

---

## Test Scenario 4.6: Continue Shopping
**Objective**: Verify that user can continue shopping from cart page.
**Test Steps**:
1. Login and add product to cart
2. Click cart icon to open cart
3. Click "Continue Shopping" button
**Expected Result**: ✓ Returns to inventory page, cart badge remains visible

---

# SECTION 5: CHECKOUT SCENARIOS

## Test Scenario 5.1: Checkout Process - Fill Information
**Objective**: Verify checkout form accepts user information.
**Test Steps**:
1. Login and add products to cart
2. Go to cart and click "Checkout" button
3. Enter First Name: "John"
4. Enter Last Name: "Doe"
5. Enter Postal Code: "12345"
6. Click "Continue" button
**Expected Result**: ✓ Proceeds to order overview page

---

## Test Scenario 5.2: Checkout - Missing First Name
**Objective**: Verify validation error when first name is missing.
**Test Steps**:
1. Go to checkout page
2. Leave First Name empty
3. Enter Last Name: "Doe"
4. Enter Postal Code: "12345"
5. Click "Continue" button
**Expected Result**: ✗ Error message: "Error: First Name is required"

---

## Test Scenario 5.3: Checkout - Missing Last Name
**Objective**: Verify validation error when last name is missing.
**Test Steps**:
1. Go to checkout page
2. Enter First Name: "John"
3. Leave Last Name empty
4. Enter Postal Code: "12345"
5. Click "Continue" button
**Expected Result**: ✗ Error message: "Error: Last Name is required"

---

## Test Scenario 5.4: Checkout - Missing Postal Code
**Objective**: Verify validation error when postal code is missing.
**Test Steps**:
1. Go to checkout page
2. Enter First Name: "John"
3. Enter Last Name: "Doe"
4. Leave Postal Code empty
5. Click "Continue" button
**Expected Result**: ✗ Error message: "Error: Postal Code is required"

---

## Test Scenario 5.5: Order Overview
**Objective**: Verify order summary displays correct items and total.
**Test Steps**:
1. Login and add 2 products to cart
2. Go to checkout and fill all required fields
3. Click "Continue" button
4. Verify order overview shows both products with prices
**Expected Result**: ✓ Order overview displays all items, subtotal, tax, and total

---

## Test Scenario 5.6: Cancel Checkout
**Objective**: Verify that user can cancel during checkout.
**Test Steps**:
1. Go to checkout and fill information
2. Click "Cancel" button
**Expected Result**: ✓ Returns to inventory page

---

## Test Scenario 5.7: Complete Purchase
**Objective**: Verify successful order completion.
**Test Steps**:
1. Login and add products to cart
2. Go to checkout and fill all information
3. Review order and click "Finish" button
**Expected Result**: ✓ Order confirmation page displays: "Thank you for your order!" with order ID

---

## Test Scenario 5.8: Checkout - Back Button
**Objective**: Verify back button works during checkout.
**Test Steps**:
1. Go to checkout info page
2. Click "Cancel" button
**Expected Result**: ✓ Returns to inventory page (cart preserved)

---

# SECTION 6: NAVIGATION & UI SCENARIOS

## Test Scenario 6.1: Logout
**Objective**: Verify that user can logout from the application.
**Test Steps**:
1. Login with valid credentials
2. Click hamburger menu (top-left)
3. Click "Logout" option
**Expected Result**: ✓ User returned to login page

---

## Test Scenario 6.2: Open Menu
**Objective**: Verify that menu opens/closes correctly.
**Test Steps**:
1. Login
2. Click hamburger menu button
3. Verify menu options appear: All Items, About, Logout, Reset App State
**Expected Result**: ✓ Menu opens and displays all options

---

## Test Scenario 6.3: Reset App State
**Objective**: Verify that app state can be reset.
**Test Steps**:
1. Login and add items to cart
2. Click hamburger menu
3. Click "Reset App State"
4. Verify cart is empty
**Expected Result**: ✓ Cart cleared, app state reset

---

## Test Scenario 6.4: About Page
**Objective**: Verify that About page opens.
**Test Steps**:
1. Login
2. Click hamburger menu
3. Click "About"
4. Verify Sauce Labs page opens in new tab
**Expected Result**: ✓ Sauce Labs website opens

---

## Test Scenario 6.5: Page Title and Header
**Objective**: Verify correct page title and header display.
**Test Steps**:
1. Login
2. Verify page header shows "PRODUCTS"
**Expected Result**: ✓ Correct header displayed

---

# SECTION 7: CART PERSISTENCE SCENARIOS

## Test Scenario 7.1: Cart Persists After Navigation
**Objective**: Verify that cart items persist when navigating between pages.
**Test Steps**:
1. Login and add product to cart
2. Click on product details
3. Navigate back
4. Verify product still in cart
**Expected Result**: ✓ Cart badge still shows "1", item remains

---

## Test Scenario 7.2: Cart Persists During Sorting
**Objective**: Verify that cart items persist when changing sort order.
**Test Steps**:
1. Login and add 2 products to cart
2. Change sort order
3. Verify cart still shows "2"
**Expected Result**: ✓ Cart preserves items despite sorting changes

---

# SECTION 8: SPECIAL USER BEHAVIORS

## Test Scenario 8.1: Problem User - Image Display Issues
**Objective**: Verify application works despite visual issues for problem_user.
**Test Steps**:
1. Login as `problem_user`
2. Navigate through products
3. Add items to cart and checkout
**Expected Result**: ✓ Functionality works (images won't display properly, but app works)

---

## Test Scenario 8.2: Performance Glitch User - Slow Performance
**Objective**: Verify application functions despite slow response times.
**Test Steps**:
1. Login as `performance_glitch_user`
2. Navigate pages (may be slow)
3. Add to cart and checkout
**Expected Result**: ✓ All functionality works (slower response time)

---

# SECTION 9: EDGE CASES & VALIDATION

## Test Scenario 9.1: Special Characters in Name Fields
**Objective**: Verify checkout accepts special characters.
**Test Steps**:
1. Go to checkout
2. Enter First Name: "Jean-Paul"
3. Enter Last Name: "O'Neill"
4. Enter Postal Code: "12345"
5. Click Continue
**Expected Result**: ✓ Accepted and proceeds to order overview

---

## Test Scenario 9.2: Long Text in Postal Code
**Objective**: Verify postal code field validation.
**Test Steps**:
1. Go to checkout
2. Enter very long text in postal code field
3. Click Continue
**Expected Result**: ✓ Accepts input and processes

---

## Test Scenario 9.3: Numeric Characters in Names
**Objective**: Verify names accept numeric characters.
**Test Steps**:
1. Go to checkout
2. Enter First Name: "Agent007"
3. Enter Last Name: "Smith2"
4. Enter Postal Code: "12345"
5. Click Continue
**Expected Result**: ✓ Accepted

---

# SECTION 10: PRICE CALCULATIONS

## Test Scenario 10.1: Subtotal Calculation
**Objective**: Verify subtotal is correctly calculated.
**Test Steps**:
1. Add products totaling $X to cart
2. Go to checkout
3. Verify subtotal shows correct amount
**Expected Result**: ✓ Subtotal = sum of all products

---

## Test Scenario 10.2: Tax Calculation
**Objective**: Verify tax is correctly calculated.
**Test Steps**:
1. Add products to cart (e.g., $100)
2. Go to checkout
3. Verify tax is approximately 8% of subtotal
**Expected Result**: ✓ Tax calculation is correct

---

## Test Scenario 10.3: Total Calculation
**Objective**: Verify total is correctly calculated.
**Test Steps**:
1. Add products to cart
2. Go to checkout
3. Verify Total = Subtotal + Tax
**Expected Result**: ✓ Total calculation is correct

---

## Summary
**Total Scenarios: 49+**

### By Category:
- Login & Authentication: 8 scenarios
- Product Listing: 5 scenarios
- Product Details: 3 scenarios
- Shopping Cart: 6 scenarios
- Checkout: 8 scenarios
- Navigation & UI: 5 scenarios
- Cart Persistence: 2 scenarios
- Special User Behaviors: 2 scenarios
- Edge Cases: 3 scenarios
- Price Calculations: 3 scenarios

---

