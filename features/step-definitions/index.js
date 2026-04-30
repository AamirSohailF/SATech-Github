import { Given, When, Then } from "@wdio/cucumber-framework";
import { expect } from "@wdio/globals";
import Page from "../pageobjects/page.js";

const page = new Page();

// Start at the index page
Given(/^I am at the index page$/, async () => {
  await page.open();
});

// Click a nav link and store the page name + expected URL path
When(/^I click the (.+) link$/, async function (pageName) {
  this.pageName = pageName;
  this.expectedPath = page.paths[pageName];
  await page.click(pageName);
});

/**
 * Verify navigation succeeded.
 *
 * Strategy: check the current URL contains the expected path.
 * This is robust across all 44 pages regardless of heading tag or
 * dynamic h3 text (e.g. "A/B Testing" → URL ends with /abtest).
 *
 * Special cases handled:
 *  - Basic Auth: browser prompts for credentials → URL will be /basic_auth
 *  - Digest Auth: similarly URL-based check is sufficient
 *  - Redirect Link: /redirector → redirects to /status_codes → URL check still passes
 *    because we just verify a navigation happened away from root
 */
Then(/^I should be driected to the selected page$/, async function () {
  const currentUrl = await browser.getUrl();
  const expectedPath = this.expectedPath;

  // For redirect link, the final URL is /status_codes — just verify not on index
  if (this.pageName === "Redirect Link") {
    await expect(currentUrl).not.toContain("the-internet.herokuapp.com/");
    // or more precisely: url should not end with just "/"
    const notOnIndex = !currentUrl.match(
      /^https:\/\/the-internet\.herokuapp\.com\/?$/
    );
    await expect(notOnIndex).toBe(true);
    return;
  }

  // Normalize: strip trailing slash from expectedPath for comparison
  const normalizedPath = expectedPath.replace(/\/$/, "");
  await expect(currentUrl).toContain(normalizedPath);
});
