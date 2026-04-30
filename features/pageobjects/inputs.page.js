/**
 * InputsPage
 * Interacts with the number input on /inputs
 */
class InputsPage {
  get input() {
    return $("input[type='number']");
  }

  async set(value) {
    const el = await this.input;
    await el.clearValue();
    await el.setValue(value);
  }
}

export default new InputsPage();
