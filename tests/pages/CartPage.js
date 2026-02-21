class CartPage {
  /**
   * @param {import('playwright').Page} page
   */
  constructor(page) {
    this.page = page;
    this.cartItems = page.locator('.cartTable tbody tr');
    this.checkoutButton = page.locator('button:has-text("Checkout")');
  }

  async isProductInCart(productName) {
    for (let i = 0; i < await this.cartItems.count(); i++) {
      const itemName = await this.cartItems.nth(i).locator('td').nth(1).textContent();
      if (itemName?.includes(productName)) {
        return true;
      }
    }
    return false;
  }

  async checkout() {
    await this.checkoutButton.click();
  }
}

module.exports = { CartPage };