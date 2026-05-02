const { test, expect } = require('@playwright/test');

const BASE_URL = 'https://www.saucedemo.com';
const CREDENTIALS = { username: 'standard_user', password: 'secret_sauce' };
const SELECTORS = {
  username: '#user-name',
  password: '#password',
  loginButton: '#login-button',
  cartLink: 'a.shopping_cart_link',
  checkoutButton: '#checkout',
  firstName: '#first-name',
  lastName: '#last-name',
  postalCode: '#postal-code',
  continueButton: '#continue',
  finishButton: '#finish',
  backHomeButton: '#back-to-products',
};

const PRODUCTS = [
  { dataTest: 'add-to-cart-sauce-labs-backpack', name: 'Sauce Labs Backpack' },
  { dataTest: 'add-to-cart-sauce-labs-bike-light', name: 'Sauce Labs Bike Light' },
];

async function login(page) {
  await page.goto(BASE_URL);
  await page.fill(SELECTORS.username, CREDENTIALS.username);
  await page.fill(SELECTORS.password, CREDENTIALS.password);
  await page.click(SELECTORS.loginButton);
  await expect(page).toHaveURL(/inventory.html/);
}

async function addProductsToCart(page) {
  for (const product of PRODUCTS) {
    await page.click(`[data-test="${product.dataTest}"]`);
  }
}

test('capture checkout workflow screenshots', async ({ page }) => {
  await login(page);
  await addProductsToCart(page);
  await page.screenshot({ path: 'test-results/screenshots/01-products-logged-in.png', fullPage: true });

  await page.click(SELECTORS.cartLink);
  await expect(page).toHaveURL(/cart.html/);
  await page.screenshot({ path: 'test-results/screenshots/02-cart-page.png', fullPage: true });

  await page.click(SELECTORS.checkoutButton);
  await expect(page).toHaveURL(/checkout-step-one.html/);
  await page.screenshot({ path: 'test-results/screenshots/03-checkout-information-empty.png', fullPage: true });

  await page.click(SELECTORS.continueButton);
  await expect(page.locator('.error-message-container')).toBeVisible();
  await page.screenshot({ path: 'test-results/screenshots/04-checkout-information-error.png', fullPage: true });

  await page.fill(SELECTORS.firstName, 'Test');
  await page.fill(SELECTORS.lastName, 'User');
  await page.fill(SELECTORS.postalCode, '12345');
  await page.click(SELECTORS.continueButton);
  await expect(page).toHaveURL(/checkout-step-two.html/);
  await page.screenshot({ path: 'test-results/screenshots/05-checkout-overview.png', fullPage: true });

  await page.click(SELECTORS.finishButton);
  await expect(page).toHaveURL(/checkout-complete.html/);
  await page.screenshot({ path: 'test-results/screenshots/06-order-confirmation.png', fullPage: true });
});
