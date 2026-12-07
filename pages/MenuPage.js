class MenuPage {
  constructor(page) {
    this.page = page;
  }

  async goToAbout() {
    await this.page.click('#react-burger-menu-btn');
    await this.page.click('#about_sidebar_link');
  }

  async goToAdmin() {
    await this.page.click('(//a[@class="oxd-main-menu-item"])[1]');
  }

  async searchUsername() {
    await this.page.fill('//input[@class="oxd-input oxd-input--active"]', 'Admin');
    await this.page.click('//button[@type="submit"]');
  }
}
module.exports = MenuPage;