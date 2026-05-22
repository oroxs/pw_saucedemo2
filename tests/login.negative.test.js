/**
 * SauceDemo Login Negative Test Suite
 * Tests invalid inputs, edge cases, and security scenarios
 */

import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage.js';
import { NEGATIVE_TEST_CASES } from '../fixtures/testData.js';

test.describe('SauceDemo Login - Negative Tests', () => {
  let loginPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    await loginPage.navigateToLogin();
  });

  test('should show error when username is empty', async ({ page }) => {
    // Arrange
    const { username, password } = NEGATIVE_TEST_CASES.EMPTY_USERNAME;

    // Act
    await loginPage.login(username, password);

    // Assert
    const isErrorDisplayed = await loginPage.isErrorMessageDisplayed();
    expect(isErrorDisplayed).toBe(true);
    console.log('✓ Empty username error test passed');
  });

  test('should show error when password is empty', async ({ page }) => {
    // Arrange
    const { username, password } = NEGATIVE_TEST_CASES.EMPTY_PASSWORD;

    // Act
    await loginPage.login(username, password);

    // Assert
    const isErrorDisplayed = await loginPage.isErrorMessageDisplayed();
    expect(isErrorDisplayed).toBe(true);
    console.log('✓ Empty password error test passed');
  });

  test('should show error when both fields are empty', async ({ page }) => {
    // Arrange
    const { username, password } = NEGATIVE_TEST_CASES.BOTH_EMPTY;

    // Act
    await loginPage.login(username, password);

    // Assert
    const isErrorDisplayed = await loginPage.isErrorMessageDisplayed();
    expect(isErrorDisplayed).toBe(true);
    console.log('✓ Both fields empty error test passed');
  });

  test('should reject SQL injection attempt in username', async ({ page }) => {
    // Arrange
    const { username, password } = NEGATIVE_TEST_CASES.SQL_INJECTION_USERNAME;

    // Act
    await loginPage.login(username, password);

    // Assert
    const isErrorDisplayed = await loginPage.isErrorMessageDisplayed();
    expect(isErrorDisplayed).toBe(true);
    
    const isLoginSuccessful = await loginPage.isLoginSuccessful();
    expect(isLoginSuccessful).toBe(false);
    console.log('✓ SQL injection in username test passed');
  });

  test('should reject SQL injection attempt in password', async ({ page }) => {
    // Arrange
    const { username, password } = NEGATIVE_TEST_CASES.SQL_INJECTION_PASSWORD;

    // Act
    await loginPage.login(username, password);

    // Assert
    const isErrorDisplayed = await loginPage.isErrorMessageDisplayed();
    expect(isErrorDisplayed).toBe(true);
    
    const isLoginSuccessful = await loginPage.isLoginSuccessful();
    expect(isLoginSuccessful).toBe(false);
    console.log('✓ SQL injection in password test passed');
  });

  test('should reject special characters in username', async ({ page }) => {
    // Arrange
    const { username, password } = NEGATIVE_TEST_CASES.SPECIAL_CHARACTERS_USERNAME;

    // Act
    await loginPage.login(username, password);

    // Assert
    const isErrorDisplayed = await loginPage.isErrorMessageDisplayed();
    expect(isErrorDisplayed).toBe(true);
    console.log('✓ Special characters in username test passed');
  });

  test('should reject XSS attempt in password', async ({ page }) => {
    // Arrange
    const { username, password } = NEGATIVE_TEST_CASES.SPECIAL_CHARACTERS_PASSWORD;

    // Act
    await loginPage.login(username, password);

    // Assert
    const isErrorDisplayed = await loginPage.isErrorMessageDisplayed();
    expect(isErrorDisplayed).toBe(true);
    
    const isLoginSuccessful = await loginPage.isLoginSuccessful();
    expect(isLoginSuccessful).toBe(false);
    console.log('✓ XSS attempt in password test passed');
  });

  test('should handle very long username gracefully', async ({ page }) => {
    // Arrange
    const { username, password } = NEGATIVE_TEST_CASES.VERY_LONG_USERNAME;

    // Act
    await loginPage.login(username, password);

    // Assert - Should not crash and should show error
    const isErrorDisplayed = await loginPage.isErrorMessageDisplayed();
    expect(isErrorDisplayed).toBe(true);
    
    const isLoginSuccessful = await loginPage.isLoginSuccessful();
    expect(isLoginSuccessful).toBe(false);
    console.log('✓ Very long username test passed');
  });

  test('should handle very long password gracefully', async ({ page }) => {
    // Arrange
    const { username, password } = NEGATIVE_TEST_CASES.VERY_LONG_PASSWORD;

    // Act
    await loginPage.login(username, password);

    // Assert - Should not crash and should show error
    const isErrorDisplayed = await loginPage.isErrorMessageDisplayed();
    expect(isErrorDisplayed).toBe(true);
    
    const isLoginSuccessful = await loginPage.isLoginSuccessful();
    expect(isLoginSuccessful).toBe(false);
    console.log('✓ Very long password test passed');
  });

  test('should reject username with only spaces', async ({ page }) => {
    // Arrange
    const { username, password } = NEGATIVE_TEST_CASES.SPACES_ONLY_USERNAME;

    // Act
    await loginPage.login(username, password);

    // Assert
    const isErrorDisplayed = await loginPage.isErrorMessageDisplayed();
    expect(isErrorDisplayed).toBe(true);
    console.log('✓ Spaces only username test passed');
  });

  test('should reject password with only spaces', async ({ page }) => {
    // Arrange
    const { username, password } = NEGATIVE_TEST_CASES.SPACES_ONLY_PASSWORD;

    // Act
    await loginPage.login(username, password);

    // Assert
    const isErrorDisplayed = await loginPage.isErrorMessageDisplayed();
    expect(isErrorDisplayed).toBe(true);
    console.log('✓ Spaces only password test passed');
  });

  test('should be case sensitive for username', async ({ page }) => {
    // Arrange
    const { username, password } = NEGATIVE_TEST_CASES.CASE_SENSITIVE_USERNAME;

    // Act
    await loginPage.login(username, password);

    // Assert
    const isLoginSuccessful = await loginPage.isLoginSuccessful();
    expect(isLoginSuccessful).toBe(false);
    
    const isErrorDisplayed = await loginPage.isErrorMessageDisplayed();
    expect(isErrorDisplayed).toBe(true);
    console.log('✓ Case sensitive username test passed');
  });

  test('should be case sensitive for password', async ({ page }) => {
    // Arrange
    const { username, password } = NEGATIVE_TEST_CASES.CASE_SENSITIVE_PASSWORD;

    // Act
    await loginPage.login(username, password);

    // Assert
    const isLoginSuccessful = await loginPage.isLoginSuccessful();
    expect(isLoginSuccessful).toBe(false);
    
    const isErrorDisplayed = await loginPage.isErrorMessageDisplayed();
    expect(isErrorDisplayed).toBe(true);
    console.log('✓ Case sensitive password test passed');
  });

  test('should reject username with leading space', async ({ page }) => {
    // Arrange
    const { username, password } = NEGATIVE_TEST_CASES.USERNAME_WITH_LEADING_SPACE;

    // Act
    await loginPage.login(username, password);

    // Assert
    const isLoginSuccessful = await loginPage.isLoginSuccessful();
    expect(isLoginSuccessful).toBe(false);
    
    const isErrorDisplayed = await loginPage.isErrorMessageDisplayed();
    expect(isErrorDisplayed).toBe(true);
    console.log('✓ Username with leading space test passed');
  });

  test('should reject password with trailing space', async ({ page }) => {
    // Arrange
    const { username, password } = NEGATIVE_TEST_CASES.PASSWORD_WITH_TRAILING_SPACE;

    // Act
    await loginPage.login(username, password);

    // Assert
    const isLoginSuccessful = await loginPage.isLoginSuccessful();
    expect(isLoginSuccessful).toBe(false);
    
    const isErrorDisplayed = await loginPage.isErrorMessageDisplayed();
    expect(isErrorDisplayed).toBe(true);
    console.log('✓ Password with trailing space test passed');
  });

  test('should clear error message on page reload', async ({ page }) => {
    // Arrange
    const { username, password } = NEGATIVE_TEST_CASES.EMPTY_USERNAME;

    // Act - Try login with empty username
    await loginPage.login(username, password);
    let isErrorDisplayed = await loginPage.isErrorMessageDisplayed();
    expect(isErrorDisplayed).toBe(true);

    // Reload the page
    await page.reload();
    await loginPage.page.waitForLoadState('networkidle');

    // Assert - Error should be cleared after reload
    isErrorDisplayed = await loginPage.isErrorMessageDisplayed();
    expect(isErrorDisplayed).toBe(false);
    console.log('✓ Error message cleared on reload test passed');
  });

  test('should not login with numeric username only', async ({ page }) => {
    // Arrange
    const username = '12345';
    const password = 'secret_sauce';

    // Act
    await loginPage.login(username, password);

    // Assert
    const isLoginSuccessful = await loginPage.isLoginSuccessful();
    expect(isLoginSuccessful).toBe(false);
    
    const isErrorDisplayed = await loginPage.isErrorMessageDisplayed();
    expect(isErrorDisplayed).toBe(true);
    console.log('✓ Numeric username only test passed');
  });

  test('should trim and validate whitespace in fields', async ({ page }) => {
    // Arrange - Username with leading/trailing spaces
    const username = '  standard_user  ';
    const password = 'secret_sauce';

    // Act
    await loginPage.login(username, password);

    // Assert
    const isLoginSuccessful = await loginPage.isLoginSuccessful();
    // Should fail because spaces are not trimmed
    expect(isLoginSuccessful).toBe(false);
    console.log('✓ Whitespace trimming validation test passed');
  });
});
