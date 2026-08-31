// @ts-check
import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage.js';
import { SignupPage } from '../pages/SignupPage.js';
import { LoginPage } from '../pages/LoginPage.js';
import { CartPage } from '../pages/CartPage.js';
import { CheckoutPage } from '../pages/CheckoutPage.js';
import { PaymentPage } from '../pages/PaymentPage.js';
import { generateUserCredentials } from '../utils/credentials.js';
import { cardDetails } from '../utils/paymentDetails.js';

// automationexercise.com rejects signup with an email that already exists,
// so this suite registers a brand-new account (unique name + email, see
// utils/credentials.js) at the start of every run instead of relying on one
// fixed, pre-existing account. Every test case runs serially on a single
// shared page to keep the registration/login session and cart contents
// intact between steps, and the account is deleted again at the end so the
// suite doesn't leave junk accounts behind on the shared demo site.
test.describe.serial('Automation Exercise - Registration to Order Completion', () => {
  /** @type {import('@playwright/test').Page} */
  let page;
  /** @type {HomePage} */
  let homePage;
  /** @type {SignupPage} */
  let signupPage;
  /** @type {LoginPage} */
  let loginPage;
  /** @type {CartPage} */
  let cartPage;
  /** @type {CheckoutPage} */
  let checkoutPage;
  /** @type {PaymentPage} */
  let paymentPage;
  /** @type {ReturnType<typeof generateUserCredentials>} */
  let user;
  /** @type {string} */
  let addedProductName;

  test.beforeAll(async ({ browser }) => {
    page = await browser.newPage();
    user = generateUserCredentials();

    // automationexercise.com serves a Google ad vignette interstitial that
    // can hijack clicks on navigation links/buttons (the URL gains a
    // #google_vignette fragment instead of navigating). Blocking the ad
    // network removes this source of flakiness entirely.
    await page.route(
      /googlesyndication\.com|doubleclick\.net|google-analytics\.com|googletagmanager\.com|googleadservices\.com|googletagservices\.com|adservice\.google\.com|google\.com\/pagead/,
      (route) => route.abort()
    );

    // The ad vignette can also try to take over via window.open() (a new
    // tab/popup) instead of just hijacking the URL fragment. Close any such
    // popup immediately so it can never steal focus from, or close, the
    // shared page the suite runs on.
    page.on('popup', (popup) => popup.close());

    homePage = new HomePage(page);
    signupPage = new SignupPage(page);
    loginPage = new LoginPage(page);
    cartPage = new CartPage(page);
    checkoutPage = new CheckoutPage(page);
    paymentPage = new PaymentPage(page);
  });

  test.afterAll(async () => {
    await page.close();
  });

  test('TC01: should register a new account with a unique, dynamically generated email', async () => {
    await signupPage.goto();
    await signupPage.startSignup(user.name, user.email);
    await expect(signupPage.accountInfoHeading).toBeVisible();

    await signupPage.fillMandatoryAccountInformation(user);
    await signupPage.createAccount();
    await expect(signupPage.accountCreatedHeading).toBeVisible();

    await signupPage.continueAfterAccountCreated();
    await expect(homePage.loggedInAsLocator(user.name)).toBeVisible();

    // Log back out so TC02 exercises the actual login form with the
    // newly created, dynamic credentials rather than an already-open session.
    await homePage.logout();
  });

  test('TC02: should log in with the registered account', async () => {
    await loginPage.goto();
    await loginPage.login(user.email, user.password);

    await expect(homePage.loggedInAsLocator(user.name)).toBeVisible();
  });

  test('TC03: should add the first product to the cart and open the cart', async () => {
    addedProductName = await homePage.getFirstProductName();
    await homePage.addFirstProductToCart();
    await homePage.goToCartFromModal();

    await expect(page).toHaveURL(/\/view_cart/);
  });

  test('TC04: should verify the exact product was added to the cart', async () => {
    const row = cartPage.productRow(addedProductName);

    await expect(row).toBeVisible();
    await expect(row.locator('.cart_description h4 a')).toHaveText(addedProductName);
  });

  test('TC05: should proceed to checkout and place the order', async () => {
    await cartPage.proceedToCheckout();
    await expect(checkoutPage.reviewOrderHeading).toBeVisible();

    await checkoutPage.placeOrder();
    await expect(page).toHaveURL(/\/payment/);
  });

  test('TC06: should pay with card details and complete the order', async () => {
    await paymentPage.fillPaymentDetails(cardDetails);
    await paymentPage.payAndConfirmOrder();

    await expect(page).toHaveURL(/\/payment_done/);
    await expect(paymentPage.orderPlacedHeading).toBeVisible();
    await expect(paymentPage.orderConfirmationMessage).toBeVisible();
  });

  test('TC07: should delete the account, cleaning up the dynamically registered user', async () => {
    await homePage.deleteAccount();
    await expect(homePage.accountDeletedHeading).toBeVisible();

    await homePage.accountDeletedContinueLink.click();
  });
});
