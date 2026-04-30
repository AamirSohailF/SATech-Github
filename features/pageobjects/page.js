import { browser } from "@wdio/globals";

/**
 * Base page object — shared across all pages.
 * Maps link text (as it appears on the index page) to URL paths.
 */
export default class Page {
  get paths() {
    return {
      "A/B Testing": "abtest",
      "Add/Remove Elements": "add_remove_elements/",
      "Basic Auth": "basic_auth",
      "Broken Images": "broken_images",
      "Challenging DOM": "challenging_dom",
      Checkboxes: "checkboxes",
      "Context Menu": "context_menu",
      "Digest Authentication": "digest_auth",
      "Disappearing Elements": "disappearing_elements",
      "Drag and Drop": "drag_and_drop",
      Dropdown: "dropdown",
      "Dynamic Content": "dynamic_content",
      "Dynamic Controls": "dynamic_controls",
      "Dynamic Loading": "dynamic_loading",
      "Entry Ad": "entry_ad",
      "Exit Intent": "exit_intent",
      "File Download": "download",
      "File Upload": "upload",
      "Floating Menu": "floating_menu",
      "Forgot Password": "forgot_password",
      "Form Authentication": "login",
      Frames: "frames",
      Geolocation: "geolocation",
      "Horizontal Slider": "horizontal_slider",
      Hovers: "hovers",
      "Infinite Scroll": "infinite_scroll",
      Inputs: "inputs",
      inputs: "inputs",
      "JQuery UI Menus": "jqueryui/menu",
      "JavaScript Alerts": "javascript_alerts",
      "JavaScript onload event error": "javascript_error",
      "Key Presses": "key_presses",
      "Large & Deep DOM": "large",
      "Multiple Windows": "windows",
      "Nested Frames": "nested_frames",
      "Notification Messages": "notification_message",
      "Redirect Link": "redirector",
      "Secure File Download": "download_secure",
      "Shadow DOM": "shadowdom",
      "Shifting Content": "shifting_content",
      "Slow Resources": "slow",
      "Sortable Data Tables": "tables",
      "Status Codes": "status_codes",
      Typos: "typos",
      "WYSIWYG Editor": "tinymce",
    };
  }

  get base() {
    return "https://the-internet.herokuapp.com";
  }

  /**
   * Click a nav link on the index page by its display name
   */
  async click(name) {
    const path = this.paths[name];
    // Use href attribute to find the exact link
    const anchor = await $(`a[href="/${path}"]`);
    await anchor.click();
  }

  /**
   * Opens a page by name (looks up in paths map) or by raw path
   */
  open(path = "") {
    if (path in this.paths) return this.open(this.paths[path]);
    return browser.url(`${this.base}/${path}`);
  }
}
