// @ts-check
import { BasePage } from './BasePage.js';

export class HomePage extends BasePage {
  static URL = 'https://automationexercise.com/';

  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    super(page);
    this.signupLoginLink = page.getByRole('link', { name: 'Signup / Login' });
    this.logoutLink = page.getByRole('link', { name: 'Logout' });
    this.deleteAccountLink = page.getByRole('link', { name: 'Delete Account' });
    this.loggedInAsText = page.getByText(/Logged in as/);

    this.firstProductCard = page.locator('.product-image-wrapper').first();
    this.firstProductName = this.firstProductCard.locator('.productinfo p');
    this.firstProductAddToCartButton = this.firstProductCard.locator('.productinfo .add-to-cart');

    this.cartModalMessage = page.getByText('Your product has been added to cart.');
    this.viewCartLink = page.getByRole('link', { name: 'View Cart' });

    this.accountDeletedHeading = page.getByRole('heading', { name: 'Account Deleted!' });
    this.accountDeletedContinueLink = page.getByRole('link', { name: 'Continue' });
  }

  async goto() {
    await super.goto(HomePage.URL);
  }

  async clickSignupLogin() {
    await this.signupLoginLink.click();
  }

  /**
   * @param {string} name
   */
  loggedInAsLocator(name) {
    return this.page.getByText(`Logged in as ${name}`);
  }

  async getFirstProductName() {
    const name = await this.firstProductName.first().textContent();
    return (name ?? '').trim();
  }

  async addFirstProductToCart() {
    // The site's ad banner can intercept pointer events on this button,
    // so force the click past the actionability/visibility check.
    await this.firstProductAddToCartButton.first().click({ force: true });
    await this.cartModalMessage.waitFor({ state: 'visible' });
  }

  async goToCartFromModal() {
    await this.clickAndWaitForUrl(this.viewCartLink, /\/view_cart/);
  }

  async logout() {
    await this.logoutLink.click();
  }

  async deleteAccount() {
    await this.deleteAccountLink.click();
  }
}
