class CheckoutPage {
  constructor(page) {
    this.page = page;
  }

  async fillForm() {
    await this.page.fill('#first-name', 'QA');
    await this.page.fill('#last-name', 'Engineer');
    await this.page.fill('#postal-code', '12345');
    await this.page.click('#continue');
    await this.page.click('#finish');
  }

  async successMessage() {
    return this.page.locator('.complete-header').innerText();
  }
}
module.exports = CheckoutPage;