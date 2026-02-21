test('should login and add Nokia Edge to cart, then checkout successfully', async ({ page }) => {
  const loginPage = new LoginPage(page);
  const productsPage = new ProductsPage(page);
  const cartPage = new CartPage(page);
  const checkoutPage = new CheckoutPage(page);

  await loginPage.goto(baseURL);
  await expect(page).toHaveTitle(/Login/i);
  await loginPage.login(username, password);
  await page.waitForNavigation();
  await page.waitForLoadState('networkidle');

  const added = await productsPage.addProductToCart('Nokia Edge');
  expect(added).toBeTruthy();
  await productsPage.goToCart();
  await page.waitForLoadState('networkidle');

  const inCart = await cartPage.isProductInCart('Nokia Edge');
  expect(inCart).toBeTruthy();
  await cartPage.checkout();
  await page.waitForLoadState('networkidle');

  await checkoutPage.fillAddress('123 Main Street, New York, NY 10001');
  await checkoutPage.acceptTerms();
  await checkoutPage.purchase();
  await page.waitForLoadState('networkidle');
  await page.waitForTimeout(2000);

  const confirmation = await checkoutPage.isPurchaseSuccessful();
  expect(confirmation).not.toBeNull();
  const isConfirmed = await checkoutPage.isConfirmationVisible();
  expect(isConfirmed).toBeTruthy();
});

const { test, expect } = require('@playwright/test');
const { LoginPage } = require('./pages/LoginPage');
const { ProductsPage } = require('./pages/ProductsPage');
const { CartPage } = require('./pages/CartPage');
const { CheckoutPage } = require('./pages/CheckoutPage');

test.describe('Ecommerce Login and Purchase Flow', () => {
  const username = 'rahulshettyacademy';
  const password = 'Learning@830$3mK2';
  const baseURL = 'https://rahulshettyacademy.com/loginpagePractise/';

  test('should login and add iPhone X to cart, then checkout successfully', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const productsPage = new ProductsPage(page);
    const cartPage = new CartPage(page);
    const checkoutPage = new CheckoutPage(page);

    await loginPage.goto(baseURL);
    await expect(page).toHaveTitle(/Login/i);
    await loginPage.login(username, password);
    await page.waitForNavigation();
    await page.waitForLoadState('networkidle');

    const added = await productsPage.addProductToCart('iphone X');
    expect(added).toBeTruthy();
    await productsPage.goToCart();
    await page.waitForLoadState('networkidle');

    const inCart = await cartPage.isProductInCart('iphone X');
    expect(inCart).toBeTruthy();
    await cartPage.checkout();
    await page.waitForLoadState('networkidle');

    await checkoutPage.fillAddress('123 Main Street, New York, NY 10001');
    await checkoutPage.acceptTerms();
    await checkoutPage.purchase();
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(2000);

    const confirmation = await checkoutPage.isPurchaseSuccessful();
    expect(confirmation).not.toBeNull();
    const isConfirmed = await checkoutPage.isConfirmationVisible();
    expect(isConfirmed).toBeTruthy();
  });
});
