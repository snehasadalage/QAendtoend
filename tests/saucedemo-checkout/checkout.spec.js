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
  cancelButton: '#cancel',
  finishButton: '#finish',
  backHomeButton: '#back-to-products',
  orderCompleteHeader: 'h2:text("Thank you for your order!")',
};

const PRODUCTS = [
  { dataTest: 'add-to-cart-sauce-labs-backpack', name: 'Sauce Labs Backpack', price: '$29.99' },
  { dataTest: 'add-to-cart-sauce-labs-bike-light', name: 'Sauce Labs Bike Light', price: '$9.99' },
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

async function openCart(page) {
  await page.click(SELECTORS.cartLink);
  await expect(page).toHaveURL(/cart.html/);
}

test.describe('SauceDemo checkout flow', () => {
  test('should review cart and proceed to checkout information page', async ({ page }) => {
    await login(page);
    await addProductsToCart(page);
    await openCart(page);

    for (const product of PRODUCTS) {
      await expect(page.locator('.cart_item', { hasText: product.name })).toBeVisible();
      await expect(page.locator('.cart_item', { hasText: product.price })).toBeVisible();
    }

    await expect(page.locator('button', { hasText: 'Checkout' })).toBeVisible();
    await page.click(SELECTORS.checkoutButton);
    await expect(page).toHaveURL(/checkout-step-one.html/);
    await expect(page.locator(SELECTORS.firstName)).toBeVisible();
    await expect(page.locator(SELECTORS.lastName)).toBeVisible();
    await expect(page.locator(SELECTORS.postalCode)).toBeVisible();
  });

  test('should display required field errors on checkout information page', async ({ page }) => {
    await login(page);
    await addProductsToCart(page);
    await openCart(page);
    await page.click(SELECTORS.checkoutButton);
    await expect(page).toHaveURL(/checkout-step-one.html/);

    await page.click(SELECTORS.continueButton);
    await expect(page.locator('.error-message-container')).toContainText('Error: First Name is required');

    await page.fill(SELECTORS.firstName, 'Test');
    await page.click(SELECTORS.continueButton);
    await expect(page.locator('.error-message-container')).toContainText('Error: Last Name is required');
  });

  test('should complete checkout and confirm the order', async ({ page }) => {
    await login(page);
    await addProductsToCart(page);
    await openCart(page);
    await page.click(SELECTORS.checkoutButton);

    await page.fill(SELECTORS.firstName, 'Test');
    await page.fill(SELECTORS.lastName, 'User');
    await page.fill(SELECTORS.postalCode, '12345');
    await page.click(SELECTORS.continueButton);
    await expect(page).toHaveURL(/checkout-step-two.html/);
    await expect(page.locator('[data-test="subtotal-label"]')).toContainText('Item total:');
    await expect(page.locator('text=Tax:')).toBeVisible();
    await expect(page.locator('[data-test="total-label"]')).toContainText('Total:');
    await expect(page.locator(`text=${PRODUCTS[0].name}`)).toBeVisible();
    await expect(page.locator(`text=${PRODUCTS[1].name}`)).toBeVisible();

    await page.click(SELECTORS.finishButton);
    await expect(page).toHaveURL(/checkout-complete.html/);
    await expect(page.locator('h2')).toHaveText('Thank you for your order!');
    await expect(page.locator(SELECTORS.backHomeButton)).toBeVisible();
  });

  test('should return to cart when checkout is canceled', async ({ page }) => {
    await login(page);
    await addProductsToCart(page);
    await openCart(page);
    await page.click(SELECTORS.checkoutButton);
    await expect(page).toHaveURL(/checkout-step-one.html/);

    await page.click(SELECTORS.cancelButton);
    await expect(page).toHaveURL(/cart.html/);
    await expect(page.locator('.cart_item')).toHaveCount(2);
  });
});
