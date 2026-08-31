// @ts-check
import { BasePage } from './BasePage.js';

export class SignupPage extends BasePage {
  static URL = 'https://automationexercise.com/login';

  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    super(page);

    const signupForm = page.locator('form').filter({ hasText: 'Signup' });
    this.nameInput = signupForm.getByPlaceholder('Name');
    this.emailInput = signupForm.getByPlaceholder('Email Address');
    this.signupButton = page.getByRole('button', { name: 'Signup' });

    this.accountInfoHeading = page.getByRole('heading', { name: 'Enter Account Information' });
    this.passwordInput = page.getByRole('textbox', { name: 'Password *' });
    this.firstNameInput = page.getByRole('textbox', { name: 'First name *' });
    this.lastNameInput = page.getByRole('textbox', { name: 'Last name *' });
    this.address1Input = page.locator('#address1');
    this.stateInput = page.getByRole('textbox', { name: 'State *' });
    this.cityInput = page.locator('#city');
    this.zipcodeInput = page.locator('#zipcode');
    this.mobileNumberInput = page.getByRole('textbox', { name: 'Mobile Number *' });
    this.createAccountButton = page.getByRole('button', { name: 'Create Account' });

    this.accountCreatedHeading = page.getByRole('heading', { name: 'Account Created!' });
    this.continueLink = page.getByRole('link', { name: 'Continue' });
  }

  async goto() {
    await super.goto(SignupPage.URL);
  }

  /**
   * @param {string} name
   * @param {string} email
   */
  async startSignup(name, email) {
    await this.nameInput.fill(name);
    await this.emailInput.fill(email);
    await this.signupButton.click();
  }

  /**
   * Fills only the mandatory (asterisked) fields on the account information form.
   * @param {{password: string, firstName: string, lastName: string, address1: string, state: string, city: string, zipcode: string, mobileNumber: string}} user
   */
  async fillMandatoryAccountInformation(user) {
    await this.passwordInput.fill(user.password);
    await this.firstNameInput.fill(user.firstName);
    await this.lastNameInput.fill(user.lastName);
    await this.address1Input.fill(user.address1);
    await this.stateInput.fill(user.state);
    await this.cityInput.fill(user.city);
    await this.zipcodeInput.fill(user.zipcode);
    await this.mobileNumberInput.fill(user.mobileNumber);
  }

  async createAccount() {
    await this.createAccountButton.click();
  }

  async continueAfterAccountCreated() {
    await this.continueLink.click();
  }
}
