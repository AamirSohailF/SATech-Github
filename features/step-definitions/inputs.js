import { Given, When, Then } from "@wdio/cucumber-framework";
import { expect } from "@wdio/globals";
import InputsPage from "../pageobjects/inputs.page.js";
import Page from "../pageobjects/page.js";

const page = new Page();

// Navigate to the inputs page
Given(/^I am on the inputs page$/, async () => {
  await page.open("inputs");
});

// Type a number into the input
When(/^I enter "(\d+)"$/, async function (num) {
  this.num = num;
  await InputsPage.set(num);
});

// Verify the input shows the number that was typed
Then(/^The input value should be the number I entered$/, async function () {
  const el = await InputsPage.input;
  await expect(el).toHaveValue(this.num);
});
