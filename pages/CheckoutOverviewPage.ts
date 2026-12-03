import { Page } from '@playwright/test';

export class CheckoutOverviewPage {
  constructor(private page: Page) {}

  title() {
    return this.page.getByTestId('title');
  }
  itemPrices() {
    return this.page.getByTestId('inventory-item-price');
  }
  subtotal() {
    return this.page.getByTestId('subtotal-label');
  }
  tax() {
    return this.page.getByTestId('tax-label');
  }
  total() {
    return this.page.getByTestId('total-label');
  }
  async finish() {
    await this.page.getByTestId('finish').click();
  }
}