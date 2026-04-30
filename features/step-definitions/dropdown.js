import { Given, When, Then } from "@wdio/cucumber-framework";
import { expect } from "@wdio/globals";
import DropdownPage from "../pageobjects/dropdown.page.js";
import Page from "../pageobjects/page.js";

const page = new Page();

// Navigate to the dropdown page
Given(/^I am on the Dropdown page$/, async () => {
  await page.open("Dropdown");
});

// Select an option by visible text
When(/^I select "(.+)"$/, async (option) => {
  await DropdownPage.select(option);
});

/**
 * Verify the displayed option text matches expectation.
 * Works for both "Option 1"/"Option 2" (after selection)
 * and "Please select an option" (placeholder, before any selection).
 */
Then(/^The dropdown value should be "(.+)"$/, async (option) => {
  const selectedText = await DropdownPage.getSelectedText();
  await expect(selectedText).toBe(option);
});
