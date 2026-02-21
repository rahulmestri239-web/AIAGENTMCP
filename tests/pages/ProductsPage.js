class ProductsPage {
  /**
   * @param {import('playwright').Page} page
   */
  constructor(page) {
    this.page = page;
    this.products = page.locator('.card-body');
    this.cartButton = page.locator('a[href*="cart"]').first();
  }

  async addProductToCart(productName) {
    for (let i = 0; i < await this.products.count(); i++) {
      const name = await this.products.nth(i).locator('h4.card-title').textContent();
      if (name?.includes(productName)) {
        await this.products.nth(i).locator('button.btn-info').click();
        return true;
      }
    }
    return false;
  }

  async goToCart() {
    if (await this.cartButton.isVisible()) {
      await this.cartButton.click();
    }
  }
}

module.exports = { ProductsPage };