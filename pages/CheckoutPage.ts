import { Page } from '@playwright/test';

export class CheckoutPage {
  constructor(private page: Page) {}

  title() {
    return this.page.getByTestId('title');
  }

  async fillInformation(firstName: string, lastName: string, postalCode: string) {
    await this.page.getByTestId('firstName').fill(firstName);
    await this.page.getByTestId('lastName').fill(lastName);
    await this.page.getByTestId('postalCode').fill(postalCode);
  }

  async continueToOverview() {
    await this.page.getByTestId('continue').click();
  }

  async finish() {
    await this.page.getByTestId('finish').click();
  }

  confirmationHeader() {
    return this.page.getByTestId('complete-header');
  }

  async backToProducts() {
    await this.page.getByTestId('back-to-products').click();
  }

  errorMessage() {
    return this.page.getByTestId('error');
  }
  
}