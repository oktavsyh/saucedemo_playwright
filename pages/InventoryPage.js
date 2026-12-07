class InventoryPage {
  constructor(page) {
    this.page = page;
  }

  async addProductByName(name) {
    const items = await this.page.$$('.inventory_item');
    for (const item of items) {
      const text = await item.locator('.inventory_item_name').innerText();
      if (text === name) {
        await item.locator('button').click();
        return;
      }
    }
    throw new Error(`Product not found: ${name}`);
  }

  async openCart() {
    await this.page.click('.shopping_cart_link');
  }

  async getCartItems() {
    return this.page.locator('.inventory_item_name').allInnerTexts();
  }
}
module.exports = InventoryPage;