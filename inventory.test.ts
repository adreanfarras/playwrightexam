import { test, expect } from '@playwright/test';
import { LoginPage } from './LoginPage';
import { InventoryPage } from './Inventory';
console.log('InventoryPage:', InventoryPage);

test.describe('SauceDemo Inventory', () => {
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

  });
test('success remove cart item', async ({ page }) => {
   
    const inventory = new InventoryPage(page);
    const cartCounter = page.locator('.fa-layers-counter.shopping_cart_badge');
    await inventory.addToCart('Sauce Labs Backpack');
    await inventory.removeFromCart('Sauce Labs Backpack');
    await expect(cartCounter).toBeHidden;

  });
test('success add to cart more than one', async ({ page }) => {
   
    const inventory = new InventoryPage(page);
    const cartCounter = page.locator('.fa-layers-counter.shopping_cart_badge');
    await inventory.addToCart('Sauce Labs Backpack');
    await expect(cartCounter).toHaveText('1');
    await inventory.addToCart('Sauce Labs Bike Light');
    await expect(cartCounter).toHaveText('2');

  });
test('success remove cart item after add more than one', async ({ page }) => {
   
    const inventory = new InventoryPage(page);
    const cartCounter = page.locator('.fa-layers-counter.shopping_cart_badge');
    await inventory.addToCart('Sauce Labs Backpack');
    await expect(cartCounter).toHaveText('1');
    await inventory.addToCart('Sauce Labs Bike Light');
    await expect(cartCounter).toHaveText('2');
    await inventory.removeFromCart('Sauce Labs Backpack');
    await expect(cartCounter).toHaveText('1');
  });

test('should sort items by name A to Z', async ({ page }) => {
    const inventory = new InventoryPage(page);
    await inventory.sortBy('az'); 
    const names = await inventory.getItemNames();

    const sorted = [...names].sort();
    expect(names).toEqual(sorted);
  });

  test('should sort items by name Z to A', async ({ page }) => {
  const inventory = new InventoryPage(page);
  await inventory.sortBy('za');

  const names = await inventory.getItemNames();
  const sorted = [...names].sort().reverse();

  expect(names).toEqual(sorted);
});

test('should sort items by price low to high', async ({ page }) => {
    const inventory = new InventoryPage(page);
    await inventory.sortBy('lohi');
    const prices = await inventory.getItemPrices();

    const sorted = [...prices].sort((a, b) => a - b);
    expect(prices).toEqual(sorted);
  });


test('should sort items by price high to low', async ({ page }) => {
  const inventory = new InventoryPage(page);
  await inventory.sortBy('hilo');

  const prices = await inventory.getItemPrices();
  const sorted = [...prices].sort((a, b) => b - a);

  expect(prices).toEqual(sorted);
});

});