import { Given, Then } from "@wdio/cucumber-framework";
import { expect } from "@wdio/globals";
import BasicAuthPage from "../pageobjects/basic_auth.page.js";

// Embed credentials in the URL — works for both valid and invalid
Given(
  /^I use basic auth to login with (\w+) and (.+)$/,
  async (username, password) => {
    await BasicAuthPage.login(username, password);
  }
);

/**
 * For valid credentials (admin/admin):
 *   The page renders: "Congratulations! You must have the proper credentials."
 *   inside .example p — we check that paragraph.
 *
 * For invalid credentials (foo/bar):
 *   Chrome shows a browser 401 page with no app DOM.
 *   The feature says message = "not authorized".
 *   We check the page source text for "Not authorized" which Chrome displays,
 *   or fall back to checking the URL still points to basic_auth (auth was denied).
 */
Then(/^I should see a paragraph saying (.+)$/, async (message) => {
  if (message.toLowerCase().includes("not authorized")) {
    // Invalid credentials: Chrome shows a plain "Not authorized" page
    // Verify by checking page source or title contains "Not authorized"
    const source = await browser.getPageSource();
    const title = await browser.getTitle();
    const pageText = (source + " " + title).toLowerCase();
    await expect(pageText.includes("not authorized")).toBe(true);
  } else {
    // Valid credentials: check the success paragraph
    const para = await BasicAuthPage.message;
    await expect(para).toBeExisting();
    await expect(para).toHaveTextContaining(message);
  }
});
