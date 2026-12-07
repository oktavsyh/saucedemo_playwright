class LoginPage {
  constructor(page) {
    this.page = page;
  }

  async open() {
    await this.page.goto('https://www.saucedemo.com/');
  }

  async login() {
    await this.page.fill('#user-name', 'standard_user');
    await this.page.fill('#password', 'secret_sauce');
    await this.page.click('#login-button');
  }

  async loginOrange() {
    await this.page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
    await this.page.fill('input[name="username"]', 'Admin');
    await this.page.fill('input[name="password"]', 'admin123');
    await this.page.click('button[type="submit"]');
  }

  async 
}
module.exports = LoginPage;