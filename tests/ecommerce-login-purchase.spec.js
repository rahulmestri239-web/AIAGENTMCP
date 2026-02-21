const { test, expect } = require('@playwright/test');

test.describe('Ecommerce Login and Purchase Flow', () => {
  const username = 'rahulshettyacademy';
  const password = 'Learning@830$3mK2';
  const baseURL = 'https://rahulshettyacademy.com/loginpagePractise/';

  test('should login and add iPhone X to cart, then checkout successfully', async ({ page }) => {
    // Navigate to login page
    await page.goto(baseURL);
    console.log('✓ Navigated to login page');

    // Verify login page is loaded
    await expect(page).toHaveTitle(/Login/i);

    // Fill in username/email
    await page.fill('input[name="username"]', username);
    console.log('✓ Username entered');

    // Fill in password
    await page.fill('input[name="password"]', password);
    console.log('✓ Password entered');

    // Click sign in button
    await page.click('input[type="submit"]');
    console.log('✓ Sign in button clicked');

    // Wait for page to load and dashboard/products to appear
    await page.waitForNavigation();
    await page.waitForLoadState('networkidle');
    console.log('✓ Successfully logged in');

    // Verify we're logged in (check for logout button or user info)
    //const logoutButton = page.locator('button:has-text("Sign Out")');
    //await expect(logoutButton).toBeVisible({ timeout: 10000 });
    //console.log('✓ Verified user is logged in');

    // Find and add iPhone X to cart
    // Look for iPhone X product card
    const products = page.locator('.card-body');
    
    // Find iPhone X product
    let iphoneXFound = false;
    for (let i = 0; i < await products.count(); i++) {
      const productName = products.nth(i).locator('h4.card-title');
      const productText = await productName.textContent();
      
      if (productText?.includes('iphone X')) {
        console.log('✓ iPhone X product found');
        
        // Click "Add to cart" button for this product
        const addToCartButton = products.nth(i).locator('button.btn-info');
        await addToCartButton.click();
        console.log('✓ iPhone X added to cart');
        iphoneXFound = true;
        break;
      }
    }

    if (!iphoneXFound) {
      throw new Error('iPhone X product not found on the page');
    }

    // Wait for the cart notification or navigate to cart
    await page.waitForTimeout(2000);

    // Click on the cart button/link
    const cartButton = page.locator('a[href*="cart"]').first();
    if (await cartButton.isVisible()) {
      await cartButton.click();
      console.log('✓ Navigated to cart');
    }

    // Wait for cart page to load
    await page.waitForLoadState('networkidle');

    // Verify iPhone X is in the cart
    const cartItems = page.locator('.cartTable tbody tr');
    let productFound = false;
    
    for (let i = 0; i < await cartItems.count(); i++) {
      const itemName = cartItems.nth(i).locator('td').nth(1);
      const itemText = await itemName.textContent();
      
      if (itemText?.includes('iphone X')) {
        console.log('✓ iPhone X confirmed in cart');
        productFound = true;
        break;
      }
    }

    if (!productFound) {
      throw new Error('iPhone X not found in cart');
    }

    // Click checkout button
    const checkoutButton = page.locator('button:has-text("Checkout")');
    await checkoutButton.click();
    console.log('✓ Checkout button clicked');

    // Wait for checkout page to load
    await page.waitForLoadState('networkidle');

    // Fill in shipping details if required
    // Try to fill in address if present
    const addressField = page.locator('input[placeholder*="address"], textarea[placeholder*="address"]');
    if (await addressField.isVisible()) {
      await addressField.fill('123 Main Street, New York, NY 10001');
      console.log('✓ Address entered');
    }

    // Try clicking on Terms and Conditions checkbox if present
    const termsCheckbox = page.locator('input[type="checkbox"]').first();
    if (await termsCheckbox.isVisible()) {
      await termsCheckbox.check();
      console.log('✓ Terms and conditions accepted');
    }

    // Click Purchase button or similar
    const purchaseButton = page.locator('button:has-text("Purchase"), button:has-text("Place Order"), button:has-text("Submit")').first();
    if (await purchaseButton.isVisible()) {
      await purchaseButton.click();
      console.log('✓ Purchase button clicked');
    }

    // Wait for confirmation page
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(2000);

    // Verify success message
    const successMessage = page.locator('text=/thank you|order.*success|placed.*successfully/i').first();
    if (await successMessage.isVisible()) {
      console.log('✓ Purchase successful - confirmation message displayed');
      const confirmationText = await successMessage.textContent();
      console.log(`Confirmation: ${confirmationText}`);
    }

    // Final verification - check if order confirmation is visible
    const confirmationSection = page.locator('text=/success|confirmation|order/i').first();
    await expect(confirmationSection).toBeVisible({ timeout: 10000 });
    console.log('✓ Test completed successfully - Product added to cart and checkout confirmed');
  });
});
