/**
 * Test Data and Fixtures for SauceDemo Tests
 */

export const TEST_USERS = {
  STANDARD_USER: {
    username: 'standard_user',
    password: 'secret_sauce',
    description: 'Valid user with standard access'
  },
  PROBLEM_USER: {
    username: 'problem_user',
    password: 'secret_sauce',
    description: 'Valid user but with UI issues'
  },
  PERFORMANCE_USER: {
    username: 'performance_glitch_user',
    password: 'secret_sauce',
    description: 'Valid user for performance testing'
  },
  LOCKED_OUT_USER: {
    username: 'locked_out_user',
    password: 'secret_sauce',
    description: 'User account locked out'
  }
};

export const INVALID_CREDENTIALS = {
  username: 'invalid_user',
  password: 'wrong_password',
  description: 'Invalid credentials for testing error handling'
};

export const TEST_CONFIG = {
  baseURL: 'https://www.saucedemo.com',
  inventoryURL: 'https://www.saucedemo.com/inventory.html',
  cartURL: 'https://www.saucedemo.com/cart.html',
  checkoutURL: 'https://www.saucedemo.com/checkout-step-one.html',
  timeout: 5000,
  navigationTimeout: 5000
};

export const ERROR_MESSAGES = {
  LOCKED_OUT: 'Sorry, this user has been locked out',
  INVALID_CREDENTIALS: 'Username and password do not match any user in this service',
  MISSING_USERNAME: 'Username is required',
  MISSING_PASSWORD: 'Password is required',
  MISSING_FIRST_NAME: 'First Name is required',
  MISSING_LAST_NAME: 'Last Name is required',
  MISSING_POSTAL_CODE: 'Postal Code is required'
};

export const PRODUCTS = [
  {
    name: 'Sauce Labs Backpack',
    price: '$29.99'
  },
  {
    name: 'Sauce Labs Bike Light',
    price: '$9.99'
  },
  {
    name: 'Sauce Labs Bolt T-Shirt',
    price: '$15.99'
  },
  {
    name: 'Sauce Labs Fleece Jacket',
    price: '$49.99'
  },
  {
    name: 'Sauce Labs Onesie',
    price: '$7.99'
  },
  {
    name: 'Test.allTheThings() T-Shirt (Red)',
    price: '$15.99'
  }
];

export const SORT_OPTIONS = {
  NAME_ASC: 'az',
  NAME_DESC: 'za',
  PRICE_ASC: 'lohi',
  PRICE_DESC: 'hilo'
};

export const CHECKOUT_DATA = {
  VALID_USER_1: {
    firstName: 'John',
    lastName: 'Doe',
    postalCode: '12345'
  },
  VALID_USER_2: {
    firstName: 'Jane',
    lastName: 'Smith',
    postalCode: '67890'
  },
  SPECIAL_CHAR_USER: {
    firstName: 'Jean-Paul',
    lastName: "O'Neill",
    postalCode: '12345'
  },
  NUMERIC_USER: {
    firstName: 'Agent007',
    lastName: 'Smith2',
    postalCode: '12345'
  },
  EMPTY_FIRST_NAME: {
    firstName: '',
    lastName: 'Doe',
    postalCode: '12345'
  },
  EMPTY_LAST_NAME: {
    firstName: 'John',
    lastName: '',
    postalCode: '12345'
  },
  EMPTY_POSTAL_CODE: {
    firstName: 'John',
    lastName: 'Doe',
    postalCode: ''
  }
};

// Negative Test Data
export const NEGATIVE_TEST_CASES = {
  EMPTY_USERNAME: {
    username: '',
    password: 'secret_sauce',
    description: 'Empty username field',
    expectedError: true
  },
  EMPTY_PASSWORD: {
    username: 'standard_user',
    password: '',
    description: 'Empty password field',
    expectedError: true
  },
  BOTH_EMPTY: {
    username: '',
    password: '',
    description: 'Both username and password empty',
    expectedError: true
  },
  SQL_INJECTION_USERNAME: {
    username: "' OR '1'='1",
    password: 'secret_sauce',
    description: 'SQL injection attempt in username',
    expectedError: true
  },
  SQL_INJECTION_PASSWORD: {
    username: 'standard_user',
    password: "' OR '1'='1' --",
    description: 'SQL injection attempt in password',
    expectedError: true
  },
  SPECIAL_CHARACTERS_USERNAME: {
    username: '!@#$%^&*()',
    password: 'secret_sauce',
    description: 'Special characters in username',
    expectedError: true
  },
  SPECIAL_CHARACTERS_PASSWORD: {
    username: 'standard_user',
    password: '<script>alert("xss")</script>',
    description: 'XSS attempt in password',
    expectedError: true
  },
  VERY_LONG_USERNAME: {
    username: 'a'.repeat(1000),
    password: 'secret_sauce',
    description: 'Very long username string',
    expectedError: true
  },
  VERY_LONG_PASSWORD: {
    username: 'standard_user',
    password: 'a'.repeat(1000),
    description: 'Very long password string',
    expectedError: true
  },
  SPACES_ONLY_USERNAME: {
    username: '   ',
    password: 'secret_sauce',
    description: 'Username with only spaces',
    expectedError: true
  },
  SPACES_ONLY_PASSWORD: {
    username: 'standard_user',
    password: '   ',
    description: 'Password with only spaces',
    expectedError: true
  },
  CASE_SENSITIVE_USERNAME: {
    username: 'STANDARD_USER',
    password: 'secret_sauce',
    description: 'Username in uppercase (case sensitivity check)',
    expectedError: true
  },
  CASE_SENSITIVE_PASSWORD: {
    username: 'standard_user',
    password: 'SECRET_SAUCE',
    description: 'Password in uppercase (case sensitivity check)',
    expectedError: true
  },
  USERNAME_WITH_LEADING_SPACE: {
    username: ' standard_user',
    password: 'secret_sauce',
    description: 'Username with leading space',
    expectedError: true
  },
  PASSWORD_WITH_TRAILING_SPACE: {
    username: 'standard_user',
    password: 'secret_sauce ',
    description: 'Password with trailing space',
    expectedError: true
  }
};
