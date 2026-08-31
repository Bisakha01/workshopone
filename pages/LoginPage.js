// @ts-check
import { BasePage } from './BasePage.js';

export class LoginPage extends BasePage {
  static URL = 'https://automationexercise.com/login';

  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    super(page);

    const loginForm = page.locator('form').filter({ hasText: 'Login' });
    this.emailInput = loginForm.getByPlaceholder('Email Address');
    this.passwordInput = loginForm.getByPlaceholder('Password');
    this.loginButton = page.getByRole('button', { name: 'Login' });
    this.errorText = page.getByText('Your email or password is incorrect!');
  }

  async goto() {
    await super.goto(LoginPage.URL);
  }

  /**
   * @param {string} email
   * @param {string} password
   */
  async login(email, password) {
    await this.emailInput.fill(email);
    await this.passwordInput.fill(password);
    await this.clickAndWaitForUrl(this.loginButton, /automationexercise\.com\/?$/);
  }
}
