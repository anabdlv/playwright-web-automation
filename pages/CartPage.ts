import { Page } from '@playwright/test';

export class CartPage {
  constructor(private page: Page) {}

  title() {
    return this.page.getByTestId('title');
  }

  async checkout() {
    await this.page.getByTestId('checkout').click();
  }

  items() {
    return this.page.getByTestId('inventory-item');
  }

  async removeItem(product: string) {
    await this.page.getByTestId(`remove-${product}`).click();
  }
  
}