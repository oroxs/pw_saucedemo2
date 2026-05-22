# SauceDemo Login Test Scenario

## Overview
This document outlines the login test scenario for SauceDemo using Playwright CLI. The test validates successful login, invalid credentials, and locked user scenarios.

---

## Test Scenario 1: Successful Login

### Objective
Verify that a user can successfully login with valid credentials.

### Test Steps

1. **Open Browser**
   ```bash
   playwright-cli open https://www.saucedemo.com/
   ```
   - Launches a new browser instance and navigates to the SauceDemo login page

2. **Take Initial Snapshot**
   ```bash
   playwright-cli snapshot
   ```
   - Captures the login page state to identify form elements

3. **Fill Username Field**
   ```bash
   playwright-cli fill e1 "standard_user"
   ```
   - Locates the username input field and enters the username `standard_user`
   - Note: Replace `e1` with the actual element reference from the snapshot

4. **Fill Password Field**
   ```bash
   playwright-cli fill e2 "secret_sauce"
   ```
   - Locates the password input field and enters the password `secret_sauce`
   - Note: Replace `e2` with the actual element reference from the snapshot

5. **Click Login Button**
   ```bash
   playwright-cli click e3
   ```
   - Clicks the login button to submit the form
   - Note: Replace `e3` with the actual element reference from the snapshot

6. **Verify Login Success**
   ```bash
   playwright-cli snapshot
   ```
   - Verifies that the user is redirected to the products/inventory page
   - Expected: URL should change to `https://www.saucedemo.com/inventory.html`
   - Expected: Products list should be visible

7. **Close Browser**
   ```bash
   playwright-cli close
   ```

### Expected Result
✓ User successfully logs in and is redirected to the inventory page with products displayed

---

## Test Scenario 2: Invalid Credentials

### Objective
Verify that the system displays an error message when invalid credentials are provided.

### Test Steps

1. **Open Browser**
   ```bash
   playwright-cli open https://www.saucedemo.com/
   ```

2. **Take Initial Snapshot**
   ```bash
   playwright-cli snapshot
   ```

3. **Fill Username Field with Invalid Username**
   ```bash
   playwright-cli fill e1 "invalid_user"
   ```

4. **Fill Password Field with Invalid Password**
   ```bash
   playwright-cli fill e2 "wrong_password"
   ```

5. **Click Login Button**
   ```bash
   playwright-cli click e3
   ```

6. **Verify Error Message**
   ```bash
   playwright-cli snapshot
   ```
   - Expected: Error message container should be visible
   - Expected Error Text: "Epic sadface: Username and password do not match any user in this service"

7. **Verify User Remains on Login Page**
   ```bash
   playwright-cli eval "window.location.pathname"
   ```
   - Expected: User should remain at `/` (login page)

8. **Close Browser**
   ```bash
   playwright-cli close
   ```

### Expected Result
✗ Login fails with appropriate error message displayed

---

## Test Scenario 3: Locked Out User

### Objective
Verify that a locked-out user receives a specific error message.

### Test Steps

1. **Open Browser**
   ```bash
   playwright-cli open https://www.saucedemo.com/
   ```

2. **Take Initial Snapshot**
   ```bash
   playwright-cli snapshot
   ```

3. **Fill Username Field with Locked Out User**
   ```bash
   playwright-cli fill e1 "locked_out_user"
   ```

4. **Fill Password Field**
   ```bash
   playwright-cli fill e2 "secret_sauce"
   ```

5. **Click Login Button**
   ```bash
   playwright-cli click e3
   ```

6. **Verify Locked Out Error Message**
   ```bash
   playwright-cli snapshot
   ```
   - Expected: Error message should indicate user is locked out
   - Expected Error Text: "Epic sadface: Sorry, this user has been locked out."

7. **Close Browser**
   ```bash
   playwright-cli close
   ```

### Expected Result
✗ Login fails with locked-out user error message

---

## Valid Test Credentials

The SauceDemo application provides the following test users:

| Username | Password | Status |
|----------|----------|--------|
| standard_user | secret_sauce | ✓ Valid |
| problem_user | secret_sauce | ✓ Valid (has UI issues) |
| performance_glitch_user | secret_sauce | ✓ Valid (performance test user) |
| locked_out_user | secret_sauce | ✗ Locked out |

---

## Element Identification Process

When running the tests:

1. After each `snapshot` command, examine the generated snapshot to identify element references (e.g., `e1`, `e2`, `e3`)
2. Replace placeholder references in the commands above with actual references
3. Common selectors can also be used:
   - Username field: `input[name="user-name"]`
   - Password field: `input[name="password"]`
   - Login button: `input[name="login-button"]`

---

## Notes

- **Base URL**: https://www.saucedemo.com/
- **Login Success Page**: https://www.saucedemo.com/inventory.html
- **Session**: Login sessions are browser-based; closing the browser will require re-login
- **Error Container**: Errors appear in the error message container at the top of the login form
