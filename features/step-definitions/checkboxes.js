import { Given, When, Then } from "@wdio/cucumber-framework";
import { expect } from "@wdio/globals";
import CheckboxesPage from "../pageobjects/checkboxes.page.js";

// Navigate to the checkboxes page
Given(/^I am on the Checkboxes page$/, async () => {
  await browser.url("https://the-internet.herokuapp.com/checkboxes");
});

// Click the checkbox (only if not already checked)
When(/^I select checkbox (\d)$/, async function (num) {
  const cb = await CheckboxesPage.checkbox(num);
  this.checkbox = cb;
  const isChecked = await cb.isSelected();
  if (!isChecked) {
    await cb.click();
  }
});

// Verify the checkbox is now checked
Then(/^The checkbox should be checked$/, async function () {
  await expect(this.checkbox).toBeSelected();
});
