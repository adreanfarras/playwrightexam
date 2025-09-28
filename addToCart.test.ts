import { Page, Locator, test, expect } from '@playwright/test';
import { LoginPage } from './LoginPage';
import { InventoryPage } from './Inventory';
import { CartPage } from './Cart';

test.describe('SauceDemo Add to Cart', () => {
  let loginPage: LoginPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.loginExpectingSuccess('standard_user', 'secret_sauce');
  });

  test('success add to cart', async ({ page }) => {
   
    const inventory = new InventoryPage(page);
    const cartCounter = page.locator('.fa-layers-counter.shopping_cart_badge');
    await inventory.addToCart('Sauce Labs Backpack');
    await expect(cartCounter).toHaveText('1');

    const cart = new CartPage(page);
    await cart.checkCart('Sauce Labs Backpack');

  });
test('success remove cart item', async ({ page }) => {
   
    const inventory = new InventoryPage(page);
    const cartCounter = page.locator('.fa-layers-counter.shopping_cart_badge');
    await inventory.addToCart('Sauce Labs Backpack');
    await expect(cartCounter).toHaveText('1');

    const cart = new CartPage(page);
    await cart.checkCart('Sauce Labs Backpack');
    await cart.removeFromCart('Sauce Labs Backpack');

  });

  });