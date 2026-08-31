# End-to-End Testing Workflow

Playwright suite covering registration through order completion on
[automationexercise.com](https://automationexercise.com), a public demo
e-commerce site used as the test target.

## Test flow (`tests/purchase.spec.js`)

All seven cases run in one `test.describe.serial` block, sharing a single
browser page/context and a single dynamically generated `user`. They must
run in order — later cases depend on state left by earlier ones.

| Case | Step | Depends on |
|------|------|------------|
| TC01 | Register a new account with a unique, dynamically generated name/email, then log back out | — |
| TC02 | Log in with that account | TC01 (account must exist) |
| TC03 | Add the first listed product to the cart, open the cart | TC02 (logged in) |
| TC04 | Verify the exact product added appears in the cart | TC03 |
| TC05 | Proceed to checkout, place the order | TC04 |
| TC06 | Fill payment details, confirm the order | TC05 |
| TC07 | Delete the account (cleanup) | TC06 (order flow finished) |

Because of `describe.serial`, running a subset (e.g. only TC02) will fail —
`beforeAll` generates a fresh random user every invocation, and only TC01
actually registers it. Always run the full file.

## Page objects (`pages/`)

One class per page, extending `BasePage` (`pages/BasePage.js`):
- `SignupPage` — registration form
- `LoginPage` — login form
- `HomePage` — nav, product listing, add-to-cart, logout, delete account
- `CartPage` — cart contents, proceed to checkout
- `CheckoutPage` — order review, place order
- `PaymentPage` — card details, pay & confirm

`BasePage.clickAndWaitForUrl()` centralizes a click-then-navigate pattern
that races the click against `waitForURL` and retries once, guarding
against the site's Google ad vignette interstitial hijacking clicks or
closing the tab (see fix history below).

## Test data (`utils/`)

- `credentials.js` — generates a unique name/email/password/address per
  run (`generateUserCredentials()`), so re-runs never collide with an
  existing account. Uses disposable `mailinator.com` addresses, not real
  PII.
- `paymentDetails.js` — static dummy card fixture using Stripe's public
  test card number (`4242 4242 4242 4242`) and a generic name (`Test User`).

## Running

```bash
npm test                                        # all projects (chromium, firefox, webkit)
npx playwright test tests/purchase.spec.js --project=chromium
npx playwright test tests/purchase.spec.js --project=chromium --headed
npm run report                                  # open last HTML report
```

CI: `.github/workflows/playwright.yml` runs `npx playwright test` on push/PR
to `main`/`master` and uploads the HTML report as a build artifact.

## Known site quirks

- automationexercise.com occasionally shows a Google ad vignette
  interstitial that hijacks a click (URL gains `#google_vignette`) or,
  less commonly, opens a popup that steals/closes the tab. Mitigations in
  place: ad-domain request blocking, popup auto-close, and the
  click-race/retry logic in `BasePage.clickAndWaitForUrl`.

## Data safety / security posture

- No real secrets or PII in the repo: test accounts are disposable and
  auto-generated, payment data is a public test card with a generic name.
- `.gitignore` excludes `.env*` preemptively (no `.env` in use yet — add
  one only if a real secret is introduced later, and never commit it).
- `package.json` is marked `"private": true` to prevent accidental
  publish.
- No direct API calls exist in the suite today; if added, pull any tokens
  from environment/CI secrets, never hardcode, and avoid logging response
  bodies containing PII.

## Open items

- `node_modules - Copy/` at the repo root looks like a stray duplicate —
  confirm it's unintended and delete.
