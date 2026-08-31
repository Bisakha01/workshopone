// @ts-check
import { BasePage } from './BasePage.js';

export class CartPage extends BasePage {
  static URL = 'https://automationexercise.com/view_cart';

  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    super(page);
    this.cartTable = page.locator('#cart_info_table');
    this.proceedToCheckoutLink = page.locator('a.check_out');
  }

  async goto() {
    await super.goto(CartPage.URL);
  }

  /**
   * @param {string} productName
   */
  productRow(productName) {
    return this.cartTable.locator('tbody tr').filter({ hasText: productName });
  }

  async proceedToCheckout() {
    await this.clickAndWaitForUrl(this.proceedToCheckoutLink, /\/checkout/);
  }
}
