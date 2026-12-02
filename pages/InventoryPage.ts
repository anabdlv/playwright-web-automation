import { Page } from '@playwright/test';

export class InventoryPage {
  constructor(private page: Page) {}

  title() {
    return this.page.getByTestId('title');
  }

  products() {
    return this.page.getByTestId('inventory-item');
  }
}