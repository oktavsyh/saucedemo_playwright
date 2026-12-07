const { Given, When, Then } = require('@cucumber/cucumber');
const { expect } = require('@playwright/test');
const LoginPage = require('../pages/LoginPage');
const InventoryPage = require('../pages/InventoryPage');
const CartPage = require('../pages/CartPage');
const CheckoutPage = require('../pages/CheckoutPage');
const MenuPage = require('../pages/MenuPage');

Given('user is on login page', async function () {
  this.login = new LoginPage(this.page);
  await this.login.open();
});


Given('user is on login orange page and login with valid credentials', async function () {
  this.loginOrange = new LoginPage(this.page);
  await this.loginOrange.loginOrange();
});

When('user click Admin Menu', async function () {
  this.menu = new MenuPage(this.page);
  await this.menu.goToAdmin();
});

Then('user search for username', async function () {
  this.menu = new MenuPage(this.page);
  await this.menu.searchUsername();
});

When('user login with valid credentials', async function () {
  await this.login.login();
});

When('user adds {string} to cart', async function (product) {
  this.inventory = new InventoryPage(this.page);
  await this.inventory.addProductByName(product);
  await this.inventory.openCart();
});

When('user adds multiple products to cart:', async function (dataTable) {
  this.inventory = new InventoryPage(this.page);
  for (const row of dataTable.raw()) {
    await this.inventory.addProductByName(row[0]);
  }
  await this.inventory.openCart();
});

When('user navigates to About page', async function () {
  const menu = new MenuPage(this.page);
  await menu.goToAbout();
});

When('user proceeds to checkout', async function () {
  const cart = new CartPage(this.page);
  await cart.checkout();
});

When('user completes checkout information', async function () {
  const checkout = new CheckoutPage(this.page);
  await checkout.fillForm();
});

Then('product {string} should be visible in cart', async function (product) {
  const items = await this.inventory.getCartItems();
  expect(items).toContain(product);
});

Then('all selected products should exist in cart', async function () {
  const items = await this.inventory.getCartItems();
  expect(items.length).toBeGreaterThan(0);
});

Then('checkout should be completed successfully', async function () {
  const checkout = new CheckoutPage(this.page);
  const msg = await checkout.successMessage();
  expect(msg).toContain('THANK YOU');
});

Then('user should be redirected to Sauce Labs website', async function () {
  expect(this.page.url()).toContain('saucelabs.com');
});