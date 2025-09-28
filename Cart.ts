import { Page, Locator, test, expect } from '@playwright/test';
export class CartPage {
  readonly page: Page;
  readonly cartDiv: Locator;
  readonly cartList: Locator;
  readonly cartContainer: Locator;
  readonly cartQty: Locator;
  readonly cartCounter: Locator;
  readonly itemNames: Locator;
  readonly itemPrices: Locator;
  

  constructor(page: Page) {
    this.page = page;
    this.cartDiv = page.locator('.cart_item');
    this.cartList = page.locator('.product_sort_container');
    this.cartContainer = page.locator('.shopping_cart_container');
    this.cartQty = page.locator('.cart_quantity');
    this.cartCounter = page.locator('.fa-layers-counter.shopping_cart_badge');
    this.itemNames = page.locator('.inventory_item_name');
    this.itemPrices = page.locator('.inventory_item_price');
    
  }

  async checkCart(itemName: string): Promise<void> {
    await this.cartContainer.click();
    const item = this.cartDiv.filter({ hasText: itemName });

    
  }

  async removeFromCart(itemName: string): Promise<void> {
    await this.cartContainer.click();
    const item = this.cartDiv.filter({ hasText: itemName });
    
    const removeButton = item.locator('button.btn_secondary.cart_button');
    await removeButton.click();
    
    await expect(item).toBeHidden();
  }

}