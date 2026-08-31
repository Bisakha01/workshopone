// @ts-check
import { BasePage } from './BasePage.js';

export class CheckoutPage extends BasePage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    super(page);
    this.addressDetailsHeading = page.getByRole('heading', { name: 'Address Details' });
    this.reviewOrderHeading = page.getByRole('heading', { name: 'Review Your Order' });
    this.placeOrderLink = page.getByRole('link', { name: 'Place Order' });
  }

  async placeOrder() {
    await this.clickAndWaitForUrl(this.placeOrderLink, /\/payment/);
  }
}
