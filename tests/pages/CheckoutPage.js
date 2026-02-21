class CheckoutPage {
  /**
   * @param {import('playwright').Page} page
   */
  constructor(page) {
    this.page = page;
    this.addressField = page.locator('input[placeholder*="address"], textarea[placeholder*="address"]');
    this.termsCheckbox = page.locator('input[type="checkbox"]').first();
    this.purchaseButton = page.locator('button:has-text("Purchase"), button:has-text("Place Order"), button:has-text("Submit")').first();
    this.successMessage = page.locator('text=/thank you|order.*success|placed.*successfully/i').first();
    this.confirmationSection = page.locator('text=/success|confirmation|order/i').first();
  }

  async fillAddress(address) {
    if (await this.addressField.isVisible()) {
      await this.addressField.fill(address);
    }
  }

  async acceptTerms() {
    if (await this.termsCheckbox.isVisible()) {
      await this.termsCheckbox.check();
    }
  }

  async purchase() {
    if (await this.purchaseButton.isVisible()) {
      await this.purchaseButton.click();
    }
  }

  async isPurchaseSuccessful() {
    if (await this.successMessage.isVisible()) {
      return await this.successMessage.textContent();
    }
    return null;
  }

  async isConfirmationVisible() {
    return await this.confirmationSection.isVisible({ timeout: 10000 });
  }
}

module.exports = { CheckoutPage };