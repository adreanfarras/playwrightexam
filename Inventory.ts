import { Page, Locator, test, expect } from '@playwright/test';

export class InventoryPage {
  readonly page: Page;
  readonly itemDiv: Locator;
  readonly sortDropdown: Locator;
  readonly itemNames: Locator;
  readonly itemPrices: Locator;
  
  

  constructor(page: Page) {
    this.page = page;
    this.itemDiv = page.locator('.inventory_item');
    this.sortDropdown = page.locator('.product_sort_container');
    this.itemNames = page.locator('.inventory_item_name');
    this.itemPrices = page.locator('.inventory_item_price');
    
  }

  async addToCart(itemName: string): Promise<void> {
    const item = this.itemDiv.filter({ hasText: itemName });
    const addButton = item.locator('button.btn_primary.btn_inventory');
    await expect(addButton).toHaveText('ADD TO CART');
    await addButton.click();
    
    const removeButton = item.locator('button.btn_secondary.btn_inventory');
    await expect(removeButton).toHaveText('REMOVE');
  }


  async removeFromCart(itemName: string): Promise<void> {
    const item = this.itemDiv.filter({ hasText: itemName });
    
    const removeButton = item.locator('button.btn_secondary.btn_inventory');
    await expect(removeButton).toHaveText('REMOVE');
    await removeButton.click();
    
    const addButton = item.locator('button.btn_primary.btn_inventory');
    await expect(addButton).toHaveText('ADD TO CART');
  }

   async sortBy(option: string): Promise<void> {
    await this.sortDropdown.selectOption(option);
  }

  async getItemNames(): Promise<string[]> {
    return await this.itemNames.allTextContents();
  }

  async getItemPrices(): Promise<number[]> {
    const prices = await this.itemPrices.allTextContents();
    return prices.map(p => parseFloat(p.replace('$', '')));
  }
}