/**
 * SauceDemo Login Test Suite
 * Uses Page Object Model (POM) for maintainability and scalability
 */

import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage.js';
import { TEST_USERS, INVALID_CREDENTIALS, ERROR_MESSAGES } from '../fixtures/testData.js';

test.describe('SauceDemo Login - OOP Implementation', () => {
  let loginPage;

  test.beforeEach(async ({ page }) => {
    // Initialize LoginPage object before each test
    loginPage = new LoginPage(page);
    await loginPage.navigateToLogin();
  });

  test('should login successfully with valid credentials', async ({ page }) => {
    // Arrange
    const { username, password } = TEST_USERS.STANDARD_USER;

    // Act
    await loginPage.login(username, password);

    // Assert
    const isSuccessful = await loginPage.isLoginSuccessful();
    expect(isSuccessful).toBe(true);
    
    const title = await loginPage.getTitle();
    expect(title).toMatch(/Swag Labs/);

    console.log('✓ Successful login test passed');
  });

  test('should show error with invalid credentials', async ({ page }) => {
    // Arrange
    const { username, password } = INVALID_CREDENTIALS;

    // Act
    await loginPage.login(username, password);

    // Assert
    const isErrorDisplayed = await loginPage.isErrorMessageDisplayed();
    expect(isErrorDisplayed).toBe(true);

    const isInvalid = await loginPage.isInvalidCredentials();
    expect(isInvalid).toBe(true);

    const errorText = await loginPage.getErrorMessageText();
    expect(errorText).toContain('do not match');

    console.log('✓ Invalid credentials test passed');
  });

  test('should show error with locked out user', async ({ page }) => {
    // Arrange
    const { username, password } = TEST_USERS.LOCKED_OUT_USER;

    // Act
    await loginPage.login(username, password);

    // Assert
    const isErrorDisplayed = await loginPage.isErrorMessageDisplayed();
    expect(isErrorDisplayed).toBe(true);

    const isLockedOut = await loginPage.isUserLockedOut();
    expect(isLockedOut).toBe(true);

    const errorText = await loginPage.getErrorMessageText();
    expect(errorText).toContain('locked out');

    console.log('✓ Locked out user test passed');
  });

  test('should remain on login page after failed login', async ({ page }) => {
    // Arrange
    const { username, password } = INVALID_CREDENTIALS;

    // Act
    await loginPage.login(username, password);

    // Assert
    const currentURL = page.url();
    expect(currentURL).toMatch(/\/$/);
    expect(currentURL).not.toContain('inventory');

    console.log('✓ Remain on login page test passed');
  });

  test('should login successfully with problem user account', async ({ page }) => {
    // Arrange
    const { username, password } = TEST_USERS.PROBLEM_USER;

    // Act
    await loginPage.login(username, password);

    // Assert
    const isSuccessful = await loginPage.isLoginSuccessful();
    expect(isSuccessful).toBe(true);

    console.log('✓ Problem user login test passed');
  });
});
