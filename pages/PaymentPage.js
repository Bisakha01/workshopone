// @ts-check
import { BasePage } from './BasePage.js';

export class PaymentPage extends BasePage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    super(page);
    this.nameOnCardInput = page.locator('input[name="name_on_card"]');
    this.cardNumberInput = page.locator('input[name="card_number"]');
    this.cvcInput = page.locator('input[name="cvc"]');
    this.expiryMonthInput = page.locator('input[name="expiry_month"]');
    this.expiryYearInput = page.locator('input[name="expiry_year"]');
    this.payAndConfirmButton = page.getByRole('button', { name: 'Pay and Confirm Order' });

    this.orderPlacedHeading = page.getByRole('heading', { name: 'Order Placed!' });
    this.orderConfirmationMessage = page.getByText('Congratulations! Your order has been confirmed!');
  }

  /**
   * @param {{nameOnCard: string, cardNumber: string, cvc: string, expiryMonth: string, expiryYear: string}} payment
   */
  async fillPaymentDetails(payment) {
    await this.nameOnCardInput.fill(payment.nameOnCard);
    await this.cardNumberInput.fill(payment.cardNumber);
    await this.cvcInput.fill(payment.cvc);
    await this.expiryMonthInput.fill(payment.expiryMonth);
    await this.expiryYearInput.fill(payment.expiryYear);
  }

  async payAndConfirmOrder() {
    await this.clickAndWaitForUrl(this.payAndConfirmButton, /\/payment_done/);
  }
}
