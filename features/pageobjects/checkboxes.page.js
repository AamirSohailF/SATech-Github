/**
 * CheckboxesPage
 * Selects checkboxes on /checkboxes
 * The page has exactly 2 checkboxes inside #checkboxes
 */
class CheckboxesPage {
  /**
   * Returns checkbox element by 1-based index
   * Uses nth-of-type to target only <input> elements, not <br> siblings
   */
  checkbox(num) {
    return $(`#checkboxes input:nth-of-type(${num})`);
  }

  async select(num) {
    const cb = await this.checkbox(num);
    await cb.click();
  }
}

export default new CheckboxesPage();
