// @ts-check

export class BasePage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    this.page = page;
  }

  async goto(path = '/') {
    await this.page.goto(path);
  }

  async getTitle() {
    return this.page.title();
  }

  /**
   * Clicks a locator and waits for the page to navigate to a URL matching
   * urlPattern. automationexercise.com occasionally shows a Google ad
   * vignette interstitial that hijacks the first click (the URL gains a
   * #google_vignette fragment instead of navigating), so this retries the
   * click once if the expected navigation doesn't happen in time. Races the
   * click against the navigation (rather than click-then-wait) and bails
   * out instead of retrying if the interstitial has already closed the page.
   * @param {import('@playwright/test').Locator} locator
   * @param {RegExp} urlPattern
   */
  async clickAndWaitForUrl(locator, urlPattern) {
    for (const timeout of [5000, 10000]) {
      if (this.page.isClosed()) {
        throw new Error('clickAndWaitForUrl: page was closed (likely an ad interstitial), aborting retry');
      }
      try {
        await Promise.all([
          this.page.waitForURL(urlPattern, { timeout }),
          locator.click({ force: true }),
        ]);
        return;
      } catch (err) {
        if (timeout === 10000) throw err;
      }
    }
  }
}
