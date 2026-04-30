/**
 * DropdownPage
 * Interacts with the dropdown on /dropdown
 */
class DropdownPage {
  get dropdown() {
    return $("select#dropdown");
  }

  async select(option) {
    const el = await this.dropdown;
    await el.selectByVisibleText(option);
  }

  /**
   * Returns the currently selected option's visible text
   */
  async getSelectedText() {
    const el = await this.dropdown;
    // Get the selected option element and read its text
    const selected = await el.$("option:checked");
    return (await selected.getText()).trim();
  }

  /**
   * Returns the current value of the dropdown
   */
  async getValue() {
    const el = await this.dropdown;
    return el.getValue();
  }
}

export default new DropdownPage();
