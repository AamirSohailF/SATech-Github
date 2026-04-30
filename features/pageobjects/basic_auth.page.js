/**
 * BasicAuthPage
 * Handles HTTP Basic Auth by embedding credentials directly in the URL.
 *
 * For valid credentials (admin/admin):
 *   The page renders a success paragraph inside .example
 *
 * For invalid credentials (foo/bar):
 *   Chrome shows a browser-level 401 page — no DOM element will exist.
 *   We verify the URL itself was blocked / browser shows auth failure.
 *   The feature expects the message "not authorized", so we check the page
 *   source or title for that text.
 */
class BasicAuthPage {
  /**
   * The success paragraph shown after valid login
   */
  get message() {
    return $(".example p");
  }

  async login(username, password) {
    await browser.url(
      `https://${username}:${password}@the-internet.herokuapp.com/basic_auth`
    );
  }
}

export default new BasicAuthPage();
