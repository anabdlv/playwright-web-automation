import { Page } from '@playwright/test';

export class CheckoutCompletePage {
  constructor(private page: Page) {}

  title() {
    return this.page.getByTestId('title');
  }

  confirmationHeader() {
    return this.page.getByTestId('complete-header');
  }

  async backToProducts() {
    await this.page.getByTestId('back-to-products').click();
  }
}