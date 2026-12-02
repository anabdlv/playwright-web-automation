import { Page } from '@playwright/test';

export class InventoryPage {
  constructor(private page: Page) {}

  title() {
    return this.page.getByTestId('title');
  }

  products() {
    return this.page.getByTestId('inventory-item');
  }

  async addToCart(product: string) {
    await this.page.getByTestId(`add-to-cart-${product}`).click();
  }

  cartBadge() {
    return this.page.getByTestId('shopping-cart-badge');
  }

  async openCart() {
    await this.page.getByTestId('shopping-cart-link').click();
  }

}